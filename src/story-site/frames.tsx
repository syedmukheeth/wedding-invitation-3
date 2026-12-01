"use client";

/** Design 3 frames: the ribboned envelope with its wax seal, the verse, the families, white petals. */
import Image from "next/image";
import { useSyncExternalStore, type CSSProperties } from "react";
import { guestZone, timeInZone } from "@/engine/lib/dates";
import { useLang } from "@/engine/lib/i18n";
import type { ResolvedWedding } from "@/engine/types";
import { callName, fill, useGuest } from "@/story/guest";
import { Reveal } from "@/story/Reveal";
import { S } from "./strings";

const cue = (i: number) => ({ "--i": i }) as CSSProperties;

/** An ivory envelope sealed in wax and tied with a satin ribbon. The guest unties it. */
export function RevealFrame({ w, onOpen }: { w: ResolvedWedding; onOpen: () => void }) {
  const { pick } = useLang();
  const g = useGuest();
  const name = g.name ? fill(pick(g.family ? S.withFamily : { en: "{name}" }), { name: g.name }) : pick(S.everyone);

  return (
    <Reveal
      axis="x"
      distance={200}
      hint={pick(S.pull)}
      label={pick(S.open)}
      onOpen={onOpen}
      art={
        <div className="env" aria-hidden>
          <div className="env-card">
            <span className="env-card-om">{pick(S.matrimony)}</span>
            <span className="env-card-names">
              {pick(w.couple.a.short)} <em>&</em> {pick(w.couple.b.short)}
            </span>
          </div>
          <div className="env-body">
            <span className="env-to">{pick(S.to)}</span>
            <span className="env-name">{name}</span>
          </div>
          <div className="env-lid" />
          <span className="tilak">
            <Image src="/photos/seal.webp" alt="" width={84} height={84} />
          </span>
          <div className="mauli" />
        </div>
      }
      handle={
        <span className="tassel" aria-hidden>
          <i />
          <i />
          <i />
        </span>
      }
    />
  );
}

export function InvocationFrame({ w }: { w: ResolvedWedding }) {
  const { pick } = useLang();
  return (
    <div className="fr-bottom fr-mid">
      <p className="cue caps" style={cue(0)}>
        {pick(S.grace)}
      </p>
      <h1 className="cue display" style={cue(1)}>
        {pick(S.matrimony)}
      </h1>
      <p className="cue names-s" style={cue(2)}>
        <span className="foil">{pick(w.couple.a.short)}</span> <em>&</em> <span className="foil">{pick(w.couple.b.short)}</span>
      </p>
      <p className="cue shloka verse" style={cue(3)}>
        “{pick(S.verse)}”
      </p>
      <p className="cue small" style={cue(4)}>
        {pick(S.verseRef)}
      </p>
    </div>
  );
}

const noSubscribe = () => () => {};

/** Together with their families, and, for guests abroad, the church time in their own time zone. */
export function FamiliesFrame({ w }: { w: ResolvedWedding }) {
  const { pick } = useLang();
  const g = useGuest();
  const call = callName(g);
  const [groom, bride] = w.families;
  const main = w.events.find((e) => e.highlight) ?? w.events.find((e) => e.dayOffset === 0) ?? w.events[0];
  // Guest's own clock: only after hydration, and only when it differs from Goa.
  const theirs = useSyncExternalStore(
    noSubscribe,
    () => {
      const zone = guestZone(w.timeZone);
      return zone ? timeInZone(main.startISO, zone) : "";
    },
    () => "",
  );

  return (
    <div className="fr-centre titles">
      {w.blessings ? (
        <p className="cue small" style={cue(0)}>
          {pick(w.blessings)}
        </p>
      ) : null}
      <p className="cue line" style={cue(1)}>
        {pick(w.invitation)}
      </p>
      {groom ? (
        <div className="cue" style={cue(2)}>
          <p className="credit-name">{pick(groom.child)}</p>
          <p className="small">
            {pick(S.sonOf)} {pick(groom.parents)}
          </p>
        </div>
      ) : null}
      {bride ? (
        <div className="cue" style={cue(3)}>
          <p className="credit-name">{pick(bride.child)}</p>
          <p className="small">
            {pick(S.daughterOf)} {pick(bride.parents)}
          </p>
        </div>
      ) : null}
      <p className="cue personal" style={cue(4)}>
        {fill(pick(call ? S.requestCall : S.request), { call })}
      </p>
      {theirs ? (
        <p className="cue small" style={cue(5)}>
          {fill(pick(S.yourTime), { time: theirs })}
        </p>
      ) : null}
    </div>
  );
}

/** Fixed petal positions so server and browser agree. One shower, once. */
const PETALS = Array.from({ length: 24 }, (_, i) => ({
  x: (i * 37) % 100,
  delay: ((i * 53) % 50) / 100,
  drift: ((i * 29) % 60) - 30,
  spin: ((i * 71) % 300) + 120,
  tone: i % 3,
}));

/** The yes: white petals, as the couple leave the church. */
export function ReplyMoment() {
  return (
    <div className="petals" aria-hidden>
      {PETALS.map((p, i) => (
        <span
          key={i}
          className={`petal t${p.tone}`}
          style={{ left: `${p.x}%`, animationDelay: `${p.delay}s`, "--drift": `${p.drift}px`, "--spin": `${p.spin}deg` } as CSSProperties}
        />
      ))}
    </div>
  );
}
