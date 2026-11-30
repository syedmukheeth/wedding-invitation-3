"use client";

import { useEffect, useRef, useState } from "react";
import type { SectionProps } from "@/engine/components/overrides";
import { SectionHeading } from "@/engine/components/SectionHeading";
import { dateParts, formatTimeRange, googleCalendarUrl, guestZone, timeInZone, zoneCity } from "@/engine/lib/dates";
import { gsap, MOTION, useGSAP } from "@/engine/lib/gsap";
import { useLang } from "@/engine/lib/i18n";
import type { ResolvedEvent, ResolvedWedding } from "@/engine/types";
import { AzulejoTile, EventIcon } from "./ornaments";

const prefersIcs = () => /iPad|iPhone|iPod|Macintosh/.test(navigator.userAgent);

/** Each celebration is an azulejo tile that turns over as it scrolls into view. */
export function Events({ wedding: w }: SectionProps) {
  const root = useRef<HTMLElement>(null);
  const { t } = useLang();
  const [zone, setZone] = useState<string | null>(null);

  useEffect(() => {
    setZone(guestZone(w.timeZone));
  }, [w.timeZone]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION.animate, () => {
        gsap.utils.toArray<HTMLElement>(".tile-inner", root.current).forEach((el, i) => {
          gsap.fromTo(
            el,
            { rotationY: 0 },
            { rotationY: 180, duration: 1.1, delay: (i % 2) * 0.12, ease: "power3.inOut", scrollTrigger: { trigger: el, start: "top 80%", once: true } },
          );
        });
      });
      mm.add(MOTION.reduce, () => {
        gsap.set(".tile-inner", { rotationY: 180 });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative px-5 py-24" aria-labelledby="events-title">
      <SectionHeading
        id="events-title"
        title={t("celebrations")}
        hint={zone ? `Times are in Goa (IST). Your time in ${zoneCity(zone)} is shown under each one.` : "All times are in Goa (IST)."}
      />
      <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-2">
        {w.events.map((e) => (
          <Tile key={e.id} e={e} w={w} zone={zone} />
        ))}
      </div>
    </section>
  );
}

function Tile({ e, w, zone }: { e: ResolvedEvent; w: ResolvedWedding; zone: string | null }) {
  const { t, pick, lang } = useLang();
  const d = dateParts(e.date, lang);
  const addToCalendar = () => {
    if (prefersIcs()) window.location.href = `/api/ics?event=${encodeURIComponent(e.id)}`;
    else window.open(googleCalendarUrl(w, e), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="tile" style={{ perspective: "1400px" }}>
      <div className="tile-inner">
        <div className="tile-face tile-front" aria-hidden>
          <AzulejoTile className="absolute inset-0 h-full w-full text-gold" />
          <div className="relative m-auto rounded-2xl bg-white/92 px-6 py-4 text-center">
            <p className="pb-1 font-display text-[30px] italic leading-[1.1] text-ink">{pick(e.name)}</p>
            <p className="text-[14px] text-ink-2">
              {d.weekday}, {d.day} {d.month}
            </p>
          </div>
        </div>
        <article className="tile-face tile-back p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[14px] text-ink-3">
                {d.weekday}, {d.day} {d.month}
              </p>
              <h3 className="mt-1 pb-1 font-display text-[32px] italic leading-[1.1] text-ink">{pick(e.name)}</h3>
            </div>
            <EventIcon name={e.icon} className="h-9 w-9 shrink-0 text-gold" />
          </div>
          <p className="mt-2 text-[18px] text-gold-2">{formatTimeRange(e.start, e.end, lang)} IST</p>
          {zone ? (
            <p className="text-[15px] text-ink-2">
              {timeInZone(e.startISO, zone)} in {zoneCity(zone)}
            </p>
          ) : null}
          <p className="mt-4 text-[18px] text-ink">{pick(e.venue.name)}</p>
          <p className="text-[15px] text-ink-3">{pick(e.venue.address)}</p>
          {e.dressCode ? (
            <p className="mt-3 text-[15px] text-ink-2">
              {t("dressCode")}: {pick(e.dressCode)}
            </p>
          ) : null}
          {e.note ? <p className="mt-1 text-[15px] italic text-ink-3">{pick(e.note)}</p> : null}
          <div className="mt-5 flex flex-wrap gap-3">
            <button type="button" className="btn-line" onClick={addToCalendar}>
              {t("addToCalendar")}
            </button>
            <a className="btn-line" href={e.venue.mapsUrl} target="_blank" rel="noopener noreferrer">
              {t("directions")}
            </a>
          </div>
        </article>
      </div>
    </div>
  );
}
