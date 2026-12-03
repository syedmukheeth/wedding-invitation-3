"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Countdown } from "@/engine/components/Countdown";
import type { HeroProps } from "@/engine/components/overrides";
import { dateParts, formatTime, guestZone, timeInZone, zoneCity } from "@/engine/lib/dates";
import { gsap, MOTION, useGSAP } from "@/engine/lib/gsap";
import { useLang } from "@/engine/lib/i18n";

/** The opened letter: editorial names, the church, and the ceremony time in the guest's own zone. */
/** The invite sentence follows the guest's name after a comma, so it starts in lower case (scripts without case are unchanged). */
const afterName = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

export function Hero({ wedding: w, guestLine, revealed }: HeroProps) {
  const root = useRef<HTMLElement>(null);
  const { t, pick, lang } = useLang();
  const d = dateParts(w.weddingDate, lang);
  const main = w.events.find((e) => e.dayOffset === 0) ?? w.events[0];
  const [zone, setZone] = useState<string | null>(null);

  useEffect(() => {
    // Client only: depends on the browser calendar and clock, so it is set after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setZone(guestZone(w.timeZone));
  }, [w.timeZone]);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      mm.add(MOTION, (ctx) => {
        const { reduce } = ctx.conditions as { reduce: boolean };
        const items = q("[data-hero]");
        if (reduce) {
          gsap.set(items, { autoAlpha: 1 });
          return;
        }
        if (!revealed) {
          gsap.set(items, { autoAlpha: 0 });
          return;
        }
        gsap
          .timeline({ defaults: { ease: "expo.out", duration: 1.3 } })
          .fromTo(q('[data-hero="a"]'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0 }, 0.1)
          .fromTo(q('[data-hero="b"]'), { autoAlpha: 0, y: 34 }, { autoAlpha: 1, y: 0, duration: 1.6 }, 0.2)
          .fromTo(q('[data-hero="c"]'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, stagger: 0.1 }, 0.7)
          .fromTo(q('[data-hero="photo"]'), { autoAlpha: 0, clipPath: "inset(12% 12% 12% 12%)" }, { autoAlpha: 1, clipPath: "inset(0% 0% 0% 0%)", duration: 1.6 }, 0.5);
      });
      return () => mm.revert();
    },
    { dependencies: [revealed], scope: root, revertOnUpdate: true },
  );

  return (
    <header ref={root} className="hero relative isolate overflow-hidden px-6 pb-20 pt-16 md:pt-20">
      <div className="paper-bg absolute inset-0 -z-10" aria-hidden />
      {w.sample ? (
        <span data-hero="c" className="sample-badge absolute end-4 top-4">
          {t("sample")}
        </span>
      ) : null}

      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[1.1fr_0.9fr]">
        <div className="text-center md:text-start">
          <p data-hero="a" className="text-[15px] text-ink-3">
            Together with their families
          </p>
          <h1 data-hero="b" className="foil mt-4 pb-2 text-[clamp(68px,19vw,150px)] leading-[0.88]">
            {pick(w.couple.a.short)} <span className="text-ink">&amp;</span>
            <br />
            {pick(w.couple.b.short)}
          </h1>
          <p data-hero="c" className="mx-auto mt-5 max-w-[34ch] text-[18px] leading-relaxed text-ink-2 md:mx-0">
            <span className="text-ink">{guestLine}</span>, {afterName(t("heroInvite"))}
          </p>
          <p data-hero="c" className="mt-4 text-[16px] text-ink">
            {d.weekday}, {d.day} {d.month} {d.year} · {pick(w.city)}
          </p>
          {zone && main ? (
            <p data-hero="c" className="mt-1 text-[15px] text-gold-2">
              Ceremony at {formatTime(main.start, "en")} IST, which is {timeInZone(main.startISO, zone)} in {zoneCity(zone)}
            </p>
          ) : null}
          <div data-hero="c" className="mt-9 flex justify-center md:justify-start">
            <Countdown target={w.mainISO} />
          </div>
        </div>

        <figure data-hero="photo" className="relative mx-auto w-[min(82vw,420px)]">
          <div className="arch-mask relative aspect-[4/5] overflow-hidden bg-bg-3">
            <Image
              src={w.heroImage.src}
              alt={pick(w.heroImage.alt)}
              fill
              priority
              sizes="(min-width: 768px) 420px, 82vw"
              className="object-cover"
              style={{ objectPosition: w.heroImage.focus }}
            />
          </div>
          <figcaption className="mt-3 text-center text-[13px] text-ink-3 md:text-start">{pick(w.heroImage.alt)}</figcaption>
        </figure>
      </div>
    </header>
  );
}
