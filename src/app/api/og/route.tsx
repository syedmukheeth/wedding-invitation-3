import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import { getWedding } from "@/content/get-wedding";
import { formatDate } from "@/engine/lib/dates";
import { sanitizeGuest } from "@/engine/lib/guest";

/*
 * Link preview image for WhatsApp, Instagram DMs and iMessage: a photograph, the guest's
 * own name, the names and the date. Rendered as PNG by next/og, then re-encoded to JPEG
 * so it stays well under WhatsApp's ~300 KB preview limit.
 */

const LOOK = {
  bg: "#f4f6f9",
  border: "#1f4fa0",
  invocation: "#1f4fa0",
  greeting: "#1a4590",
  line: "#3a4861",
  names: "#13213a",
  date: "#13213a",
  city: "#5c697f",
  invited: "you are invited to the wedding of",
  invitedNoGuest: "to the wedding of",
};

const LATIN = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 &,.'’:;!?()-#/·°";

async function googleFont(family: string, spec: string, text: string) {
  const url = `https://fonts.googleapis.com/css2?family=${family.replace(/ /g, "+")}:${spec}&text=${encodeURIComponent(text)}`;
  const css = await (await fetch(url)).text();
  const src = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/);
  if (!src) throw new Error(`Font not available: ${family}`);
  return (await fetch(src[1])).arrayBuffer();
}

type OgFont = { name: string; data: ArrayBuffer; weight: 400 | 600; style: "normal" | "italic" };
let fontsPromise: Promise<OgFont[]> | null = null;
function loadFonts(invocation: string) {
  fontsPromise ??= Promise.all([
    googleFont("Playfair Display", "ital,wght@1,600", LATIN),
    googleFont("Playfair Display", "wght@400", LATIN),
    googleFont("Playfair Display", "wght@400", invocation || "x"),
  ]).then(([italic, regular, arabic]): OgFont[] => [
    { name: "Garamond", data: italic, weight: 600, style: "italic" },
    { name: "Garamond", data: regular, weight: 400, style: "normal" },
    { name: "Amiri", data: arabic, weight: 400, style: "normal" },
  ]);
  fontsPromise.catch(() => {
    fontsPromise = null;
  });
  return fontsPromise;
}

// The photo never changes per request: read it once, from the project root so it is traced into the function.
const photo = `data:image/jpeg;base64,${await readFile(join(process.cwd(), "public/photos/og-side.jpg"), "base64")}`;

export async function GET(req: Request) {
  const url = new URL(req.url);
  const guest = sanitizeGuest(url.searchParams.get("to"));
  const w = await getWedding();
  const fonts = await loadFonts(w.invocation?.line ?? "");
  const names = `${w.couple.a.short.en} & ${w.couple.b.short.en}`;

  const png = new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: LOOK.bg }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo} width={520} height={630} alt="" style={{ objectFit: "cover" }} />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            flex: 1,
            padding: "0 44px",
            border: `2px solid ${LOOK.border}`,
            margin: 24,
            textAlign: "center",
          }}
        >
          <div style={{ fontFamily: "Amiri", fontSize: 34, color: LOOK.invocation }}>{w.invocation?.line ?? ""}</div>
          <div style={{ fontFamily: "Garamond", fontStyle: "italic", fontWeight: 600, fontSize: 40, color: LOOK.greeting, marginTop: 24 }}>
            {guest ? `Dear ${guest},` : "You are invited"}
          </div>
          <div style={{ fontFamily: "Garamond", fontSize: 28, color: LOOK.line, marginTop: 8 }}>
            {guest ? LOOK.invited : LOOK.invitedNoGuest}
          </div>
          <div style={{ fontFamily: "Garamond", fontStyle: "italic", fontWeight: 600, fontSize: 72, color: LOOK.names, marginTop: 14, lineHeight: 1.1 }}>
            {names}
          </div>
          <div style={{ fontFamily: "Garamond", fontSize: 30, color: LOOK.date, marginTop: 22 }}>
            {formatDate(w.weddingDate, "en", { weekday: true })}
          </div>
          <div style={{ fontFamily: "Garamond", fontSize: 26, color: LOOK.city, marginTop: 4 }}>{w.city.en}</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts },
  );

  const jpeg = await sharp(Buffer.from(await png.arrayBuffer())).jpeg({ quality: 82, mozjpeg: true }).toBuffer();
  return new Response(new Uint8Array(jpeg), {
    headers: {
      "Content-Type": "image/jpeg",
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}
