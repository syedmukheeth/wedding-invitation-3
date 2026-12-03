"use client";

import { useRef, type ReactNode } from "react";
import { preload } from "react-dom";
import { formatDate } from "@/engine/lib/dates";
import { gsap, useGSAP } from "@/engine/lib/gsap";
import { useLang } from "@/engine/lib/i18n";
import type { ResolvedWedding } from "@/engine/types";

export interface IntroProps {
  wedding: ResolvedWedding;
  guestLine: ReactNode;
  onOpenStart: () => void;
  onBurst: (x: number, y: number) => void;
  onReveal: () => void;
  onDone: () => void;
}

/**
 * Coastal Editorial intro. A cotton-paper envelope (real paper texture) closed with a real
 * wax seal sits on a field of Goan azulejo tiles. Tap: the seal cracks in two, the flap
 * lifts, the letter rises out and opens up to become the invitation.
 */
export function Intro({ wedding: w, guestLine, onOpenStart, onBurst, onReveal, onDone }: IntroProps) {
  const root = useRef<HTMLDivElement>(null);
  const opening = useRef(false);
  const { t, pick, lang } = useLang();
  const { contextSafe } = useGSAP({ scope: root });

  preload("/photos/paper.avif", { as: "image", type: "image/avif", fetchPriority: "high" });
  preload("/photos/seal.webp", { as: "image", type: "image/webp", fetchPriority: "high" });

  // contextSafe only wraps the handler; the refs are read when the gate is opened, not during render.
  // eslint-disable-next-line react-hooks/refs
  const open = contextSafe(() => {
    const el = root.current;
    if (!el || opening.current) return;
    opening.current = true;
    onOpenStart();

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onReveal();
      gsap.to(el, { autoAlpha: 0, duration: 0.5, onComplete: onDone });
      return;
    }

    const env = el.querySelector<HTMLElement>(".envelope")?.getBoundingClientRect();
    const letter = el.querySelector<HTMLElement>(".letter")?.getBoundingClientRect();
    if (!env || !letter) return;
    const fill = Math.max(window.innerWidth / letter.width, window.innerHeight / letter.height) * 1.12;

    const tl = gsap.timeline({ onComplete: onDone });
    tl.to(".gate-cta", { autoAlpha: 0, duration: 0.3 }, 0)
      .to(".seal-l", { x: -24, y: 34, rotation: -26, autoAlpha: 0, duration: 0.75, ease: "power2.in" }, 0.05)
      .to(".seal-r", { x: 24, y: 38, rotation: 22, autoAlpha: 0, duration: 0.75, ease: "power2.in" }, 0.05)
      .to(".env-address", { autoAlpha: 0, duration: 0.4 }, 0.2)
      .to(".env-flap", { rotationX: 180, duration: 0.85, ease: "power2.inOut" }, 0.35)
      .set(".env-flap", { zIndex: 1 }, 0.78)
      .to(".letter", { yPercent: -58, duration: 0.95, ease: "power3.out" }, 1.05)
      .call(() => onBurst(env.left + env.width / 2, env.top + env.height * 0.2), [], 1.35)
      .to([".env-back", ".env-front", ".env-flap"], { y: window.innerHeight * 0.7, autoAlpha: 0, duration: 0.8, ease: "power2.in" }, 1.85)
      .to(".letter", { yPercent: 0, scale: fill, duration: 1.05, ease: "power2.inOut" }, 1.9)
      .to(".letter-text", { autoAlpha: 0, duration: 0.4 }, 2.2)
      .call(onReveal, [], 2.75)
      .to(el, { autoAlpha: 0, duration: 0.6, ease: "power1.inOut" }, 2.85);
  });

  const names = `${pick(w.couple.a.short)} & ${pick(w.couple.b.short)}`;

  return (
    <div ref={root} className="gate fixed inset-0 z-[60] overflow-hidden" style={{ touchAction: "none" }}>
      <div className="gate-bg absolute inset-0" aria-hidden />
      <button type="button" onClick={open} className="gate-hit absolute inset-0 grid place-items-center px-6" aria-label={`${t("openInvite")}: ${names}`}>
        <span className="envelope relative block w-[min(88vw,520px)]" style={{ aspectRatio: "1.42", perspective: "1200px" }}>
          <span className="env-back paper absolute inset-0 block" />
          <span className="letter paper-letter absolute inset-x-[5%] bottom-[6%] top-[6%] grid place-items-center px-6 text-center">
            <span className="letter-text block">
              <span className="block pb-1 font-display text-[clamp(32px,8.5vw,48px)] leading-[1] text-gold">{names}</span>
              <span className="mt-1 block text-[13px] text-ink-2">
                {formatDate(w.weddingDate, lang)}{t("comma")}{pick(w.city)}
              </span>
            </span>
          </span>
          <span className="env-front paper-front absolute inset-0 block">
            <svg className="absolute inset-0 h-full w-full text-ink" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
              <path d="M0 100 L50 60 L100 100 M0 0 L42 46 M100 0 L58 46" fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            </svg>
          </span>
          <span className="env-flap paper-flap absolute inset-x-0 top-0 block h-[52%]" />
          <span className="env-address absolute inset-x-0 bottom-[7%] block text-center">
            <span className="block font-display text-[clamp(18px,4.8vw,23px)] text-ink">{guestLine}</span>
            <span className="mt-0.5 block text-[12px] text-ink-2">{lang === "en" ? `with love from ${names}` : names}</span>
          </span>
          <span className="seal absolute left-1/2 top-[52%] block aspect-square w-[21%] -translate-x-1/2 -translate-y-1/2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/photos/seal.webp" alt="" className="seal-l absolute inset-0 h-full w-full" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/photos/seal.webp" alt="" className="seal-r absolute inset-0 h-full w-full" />
          </span>
        </span>
      </button>
      <span className="gate-cta pointer-events-none absolute bottom-[9svh] left-1/2 -translate-x-1/2">
        <span className="cta-pill">Break the seal</span>
      </span>
    </div>
  );
}
