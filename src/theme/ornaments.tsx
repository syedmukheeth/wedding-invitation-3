import type { CSSProperties, ReactNode } from "react";
import type { EventIconName, InfoIconName } from "@/engine/types";

/** Round chapel arch in a 0 to 100 box. Same outline as the --arch-mask in globals.css. */
export const ARCH_D = "M0 100 L0 36 C0 16 22 0 50 0 C78 0 100 16 100 36 L100 100 Z";

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

type Svg = { className?: string; style?: CSSProperties };

export function ArchFrame({ className }: Svg) {
  return (
    <svg className={className} viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" aria-hidden>
      <path d={ARCH_D} stroke="currentColor" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function Divider({ className }: Svg) {
  return (
    <svg className={className} viewBox="0 0 240 24" fill="none" stroke="currentColor" aria-hidden>
      <path d="M2 12H100" strokeWidth="0.8" />
      <path d="M140 12H238" strokeWidth="0.8" />
      <rect x="113" y="5" width="14" height="14" transform="rotate(45 120 12)" strokeWidth="1" />
      <rect x="117" y="9" width="6" height="6" transform="rotate(45 120 12)" fill="currentColor" stroke="none" />
    </svg>
  );
}

/**
 * One azulejo tile: the cobalt-on-white Portuguese tiles of Goa's old houses and churches.
 * Corner arcs join into full circles when tiles repeat.
 */
export function AzulejoTile({ className }: Svg) {
  return (
    <svg className={className} viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="100" height="100" fill="#fbfcfe" />
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="50" cy="50" r="17" />
        <path d="M0 18A18 18 0 0 0 18 0M82 0A18 18 0 0 0 100 18M100 82A18 18 0 0 0 82 100M18 100A18 18 0 0 0 0 82" />
        <path d="M8 8C20 14 26 20 32 32M92 8C80 14 74 20 68 32M92 92C80 86 74 80 68 68M8 92C20 86 26 80 32 68" strokeWidth="1.4" />
      </g>
      <g fill="currentColor">
        {range(8).map((i) => (
          <path key={i} transform={`rotate(${i * 45} 50 50)`} d="M50 33C55 26 55 19 50 13C45 19 45 26 50 33Z" fillOpacity={i % 2 ? 0.55 : 0.9} />
        ))}
        <circle cx="50" cy="50" r="5" />
        {[0, 1, 2, 3].map((i) => (
          <circle key={`d${i}`} cx="50" cy="3" r="2.2" transform={`rotate(${i * 90} 50 50)`} />
        ))}
      </g>
    </svg>
  );
}

/** Faint tile field used once behind the closing words. */
export function Mandala({ className }: Svg) {
  return (
    <svg className={className} viewBox="0 0 400 400" fill="none" stroke="currentColor" aria-hidden>
      <g strokeWidth="0.8">
        {range(4).map((r) =>
          range(4).map((c) => (
            <g key={`${r}-${c}`} transform={`translate(${c * 100} ${r * 100})`}>
              <circle cx="50" cy="50" r="17" />
              <path d="M0 18A18 18 0 0 0 18 0M82 0A18 18 0 0 0 100 18M100 82A18 18 0 0 0 82 100M18 100A18 18 0 0 0 0 82" />
            </g>
          )),
        )}
      </g>
    </svg>
  );
}

const EVENT_ICONS: Partial<Record<EventIconName, ReactNode>> = {
  haldi: (
    <>
      <path d="M9 24h30c-1.5 9-7.5 15-15 15S10.5 33 9 24Z" />
      <path d="M15 24c1.5-5 5-8 9-8s7.5 3 9 8" />
      <path d="M24 9v4M18 11l2 3M30 11l-2 3" />
    </>
  ),
  church: (
    <>
      <path d="M24 4v8M20 8h8" />
      <path d="M12 44V24l12-8 12 8v20" />
      <path d="M20 44v-9a4 4 0 0 1 8 0v9" />
      <path d="M6 44h36" />
    </>
  ),
  reception: (
    <>
      <path d="M14 6h10l-1 12a4 4 0 0 1-8 0Z" />
      <path d="M19 22v16M14 38h10" />
      <path d="M27 9h10l-1 12a4 4 0 0 1-8 0Z" />
      <path d="M32 25v13M27 38h10" />
    </>
  ),
  brunch: (
    <>
      <path d="M10 20h22v8a11 11 0 0 1-22 0Z" />
      <path d="M32 22h3a4 4 0 0 1 0 8h-4" />
      <path d="M8 42h28" />
      <path d="M16 8c-2 3 2 5 0 8M22 8c-2 3 2 5 0 8" />
    </>
  ),
};

const FALLBACK_ICON = (
  <>
    <circle cx="19" cy="26" r="9" />
    <circle cx="29" cy="26" r="9" />
  </>
);

export function EventIcon({ name, className }: Svg & { name: EventIconName }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {EVENT_ICONS[name] ?? FALLBACK_ICON}
    </svg>
  );
}

const INFO_ICONS: Record<InfoIconName, ReactNode> = {
  plane: <path d="M10.2 21.5 13 14.2l6.6-1.3a1.7 1.7 0 0 0 0-3.4L13 8.3 10.2 1.5H8.4l1.2 6.8-4.9.9-2-2.2H1.5L2.8 12l-1.3 4.5h1.2l2-2.2 4.9.9-1.2 6.8z" />,
  hotel: (
    <>
      <path d="M4 21V5.5L12 3l8 2.5V21" />
      <path d="M2.5 21h19M9 21v-4h6v4M8 8h2M14 8h2M8 12h2M14 12h2" />
    </>
  ),
  weather: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </>
  ),
  dress: (
    <>
      <path d="M12 3.5a2 2 0 1 1 2 2c-1 0-2 .7-2 1.7" />
      <path d="M12 7.2 3 13h18z" />
      <path d="M7 13l-1.5 8h13L17 13" />
    </>
  ),
  gift: (
    <>
      <rect x="3" y="9" width="18" height="12" rx="1" />
      <path d="M2.5 9h19M12 9v12" />
      <path d="M12 9C10 5 6.5 4.5 6.5 6.8 6.5 8.6 9.5 9 12 9ZM12 9c2-4 5.5-4.5 5.5-2.2 0 1.8-3 2.2-5.5 2.2Z" />
    </>
  ),
  car: (
    <>
      <path d="M3 16.5v-4l2.2-5.2A2 2 0 0 1 7 6h10a2 2 0 0 1 1.8 1.3L21 12.5v4" />
      <path d="M2.5 16.5h19M6.5 19.5v-3M17.5 19.5v-3M3 12.5h18" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M12 11v6M12 7.5v.5" />
    </>
  ),
};

export function InfoIcon({ name, className }: Svg & { name: InfoIconName }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {INFO_ICONS[name]}
    </svg>
  );
}
