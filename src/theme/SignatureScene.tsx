"use client";

import Image from "next/image";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { useEffect, useRef, useState } from "react";
import { gsap, MOTION, useGSAP } from "@/engine/lib/gsap";
import type { ResolvedWedding } from "@/engine/types";

if (typeof window !== "undefined") gsap.registerPlugin(MotionPathPlugin);

const ARC = "M44 168 C120 40 280 40 356 168";

function clock(zone: string) {
  return new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: zone }).format(new Date());
}

/**
 * The journey home. Scrolling flies the couple from Toronto to Goa along a drawn arc,
 * with both cities' live clocks, then the cobalt sky over the church opens with the verse.
 */
export function SignatureScene({ wedding: w }: { wedding: ResolvedWedding }) {
  const root = useRef<HTMLElement>(null);
  const [times, setTimes] = useState<{ to: string; goa: string } | null>(null);

  useEffect(() => {
    const tick = () => setTimes({ to: clock("America/Toronto"), goa: clock(w.timeZone) });
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, [w.timeZone]);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      mm.add(MOTION, (ctx) => {
        const { reduce } = ctx.conditions as { reduce: boolean };
        if (reduce) {
          gsap.set(q(".sky-reveal"), { clipPath: "circle(150% at 50% 50%)" });
          return;
        }
        const beats = q(".trip-beat");
        gsap.set(beats, { autoAlpha: 0, y: 16 });
        gsap.set(q(".sky-reveal"), { clipPath: "circle(0% at 89% 76%)" });
        gsap.set(q(".verse-line"), { autoAlpha: 0, y: 18 });
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: q(".trip-pin")[0],
            start: "top top",
            end: () => `+=${Math.round(window.innerHeight * 4)}`,
            pin: true,
            scrub: 0.7,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        tl.fromTo(q(".trip-arc"), { drawSVG: "0%" }, { drawSVG: "100%", duration: 2.4 }, 0)
          .to(q(".trip-plane"), { motionPath: { path: ARC, align: q(".trip-arc")[0], alignOrigin: [0.5, 0.5], autoRotate: true }, duration: 2.4 }, 0);
        beats.forEach((b, i) => {
          tl.to(b, { autoAlpha: 1, y: 0, duration: 0.2 }, 0.15 + i * 0.8).to(b, { autoAlpha: 0, y: -16, duration: 0.2 }, 0.75 + i * 0.8);
        });
        tl.to(q(".sky-reveal"), { clipPath: "circle(150% at 89% 76%)", duration: 1.2, ease: "power2.in" }, 2.5)
          .to(q(".verse-line"), { autoAlpha: 1, y: 0, duration: 0.3, stagger: 0.25, ease: "power2.out" }, 3.3)
          .to({}, { duration: 0.5 });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative" aria-labelledby="trip-title">
      <div className="trip-pin trip relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-6 py-16 text-center">
        <p className="text-[15px] tracking-[0.04em] text-white/70">The journey home</p>
        <h2 id="trip-title" className="mt-2 pb-1 font-display text-[clamp(36px,9vw,58px)] italic leading-[1.1] text-white">
          From Toronto to Goa
        </h2>

        <div className="relative mt-8 w-[min(92vw,620px)]">
          <svg viewBox="0 0 400 210" className="w-full overflow-visible" aria-hidden>
            <path d={ARC} fill="none" stroke="#ffffff" strokeOpacity="0.25" strokeWidth="1.2" strokeDasharray="2 6" />
            <path className="trip-arc" d={ARC} fill="none" stroke="#ffffff" strokeWidth="1.6" />
            <circle cx="44" cy="168" r="5" fill="#ffffff" />
            <circle cx="356" cy="168" r="5" fill="#ffffff" />
            <g className="trip-plane">
              <path d="M-9 0 9 0M3-7 9 0 3 7M-6-4-9 0-6 4" stroke="#ffffff" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </svg>
          <div className="mt-2 flex justify-between text-start text-white">
            <div>
              <p className="font-display text-[22px] italic">Toronto</p>
              <p className="text-[13px] text-white/70">YYZ{times ? ` · ${times.to}` : ""}</p>
            </div>
            <div className="text-end">
              <p className="font-display text-[22px] italic">Goa</p>
              <p className="text-[13px] text-white/70">GOX{times ? ` · ${times.goa}` : ""}</p>
            </div>
          </div>
        </div>

        <div className="trip-copy relative mt-10 w-full max-w-md text-white">
          <p className="trip-beat text-[19px]">About 20 hours, one stop on the way.</p>
          <p className="trip-beat text-[19px]">Pack linen, sunscreen and shoes for the sand.</p>
          <p className="trip-beat text-[19px]">Land at Mopa (GOX) or Dabolim (GOI). We will be waiting.</p>
        </div>

        <div className="sky-reveal absolute inset-0 grid place-items-end overflow-hidden" aria-hidden={false}>
          <Image src="/photos/church-sky.webp" alt="" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d1f3d]/85 via-[#0d1f3d]/20 to-transparent" />
          <blockquote className="relative mx-auto w-full max-w-xl px-6 pb-[12svh] text-center text-white">
            <p className="verse-line font-display text-[clamp(26px,6.5vw,40px)] italic leading-[1.25]">Love is patient and is kind.</p>
            <p className="verse-line mt-3 text-[18px] leading-relaxed text-white/90">
              It bears all things, believes all things, hopes all things, and endures all things.
            </p>
            <p className="verse-line mt-3 text-[13px] tracking-[0.06em] text-white/70">1 Corinthians 13:4, 7 (World English Bible)</p>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
