"use client";

/** Design 3 (Christian, Goa, NRI): envelope, the Nuptial Mass card and the order of service. */
import Image from "next/image";
import { useSyncExternalStore, type ReactNode } from "react";
import { formatDate, formatTime, guestZone, timeInZone, zoneCity } from "@/engine/lib/dates";
import { useLang } from "@/engine/lib/i18n";
import type { ResolvedWedding } from "@/engine/types";
import { S } from "./strings";

const noSubscribe = () => () => {};

/** Ivory envelope with an olive ribbon and a real wax seal where the flap meets. */
export function EnvelopeFront({ w, address }: { w: ResolvedWedding; address: ReactNode }) {
  const { pick } = useLang();
  return (
    <>
      <span className="ev-flap" aria-hidden />
      <span className="ev-border" aria-hidden />
      <span className="ribbon" aria-hidden />
      <span className="wax" aria-hidden>
        <Image src="/photos/seal.webp" alt="" fill sizes="96px" priority />
      </span>
      <span className="ev-front">
        <span className="ev-title">Holy Matrimony</span>
        {address}
        <span className="ev-from">
          {pick(w.couple.a.short)} {pick(S.with)} {pick(w.couple.b.short)}
        </span>
      </span>
    </>
  );
}

/** The card: verse, grace, the couple and their parents, the Mass, the church, the reception. */
export function InvitationLeaf({ w }: { w: ResolvedWedding }) {
  const { pick, lang } = useLang();
  const mass = w.events.find((e) => e.icon === "church") ?? w.events.find((e) => e.dayOffset === 0) ?? w.events[0];
  const reception = w.events.find((e) => e.id === "reception");
  const [groom, bride] = w.families;
  // The guest's own clock, for family abroad: computed in the browser, hidden when it matches Goa.
  const local = useSyncExternalStore(
    noSubscribe,
    () => {
      const zone = guestZone(w.timeZone, new Date(mass.startISO));
      return zone ? `${timeInZone(mass.startISO, zone)}, ${zoneCity(zone)}` : "";
    },
    () => "",
  );

  return (
    <div className="patrika">
      <p className="pk-verse">{pick(S.verse)}</p>
      <p className="pk-small">{pick(S.verseRef)}</p>
      <div className="pk-rule" aria-hidden />
      <p className="pk-small">{pick(S.grace)}</p>
      <p className="pk-body">{pick(S.together)}</p>

      <div className="pk-couple">
        {groom ? (
          <>
            <p className="pk-name">{pick(groom.child)}</p>
            <p className="pk-small">
              {pick(S.sonOf)} {pick(groom.parents)}
            </p>
          </>
        ) : null}
        <p className="pk-with">{pick(S.with)}</p>
        {bride ? (
          <>
            <p className="pk-name">{pick(bride.child)}</p>
            <p className="pk-small">
              {pick(S.daughterOf)} {pick(bride.parents)}
            </p>
          </>
        ) : null}
      </div>

      <p className="pk-body">
        {pick(S.request)} {pick(S.sacrament)}
      </p>

      <div className="pk-rule" aria-hidden />

      <p className="pk-date">{formatDate(mass.date, lang, { weekday: true })}</p>
      <p className="pk-muhurat">{formatTime(mass.start, lang)}</p>
      {local ? (
        <p className="pk-small">
          {pick(S.yourTime)}: {local}
        </p>
      ) : null}
      <p className="pk-body">
        {pick(mass.venue.name)}
        <br />
        <span className="pk-small">{pick(mass.venue.address)}</span>
      </p>
      {reception ? (
        <p className="pk-small">
          {pick(S.reception)}: {formatTime(reception.start, lang)}, {pick(reception.venue.name)}
        </p>
      ) : null}
    </div>
  );
}

/** The order of service, as a church prints it for the pews. */
export function RitualLeaf({ w }: { w: ResolvedWedding }) {
  const { pick } = useLang();
  const mass = w.events.find((e) => e.icon === "church") ?? w.events[0];
  return (
    <div className="pk-inner">
      <h2 className="pk-heading">{pick(S.leaves[2])}</h2>
      <p className="pk-body pk-center">{pick(S.serviceIntro)}</p>
      <p className="pk-small pk-center">{pick(mass.venue.name)}</p>
      <ol className="steps">
        {S.service.map((s, i) => (
          <li key={i}>
            <p className="step-title">{pick(s.title)}</p>
            <p className="step-text">{pick(s.text)}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
