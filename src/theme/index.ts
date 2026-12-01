/**
 * Theme contract. Every site's src/theme must export these names.
 *
 * Design 3, Coastal Editorial (Goa): lime wash white, deep cobalt ink, ONE azulejo cobalt accent.
 * Type: Bricolage Grotesque (heavy, slightly condensed titles), Geist (text). No gradient text anywhere.
 * Shapes: imagery uses the round topped church window; buttons and chips are pills; containers and inputs are 16px.
 * Imagery: real church of Our Lady of the Immaculate Conception, real paper, real wax seal. No couple photos.
 */
import type { ThemeOverrides } from "@/engine/components/overrides";
import { Hero } from "./Hero";

export { Intro } from "./Intro";
export { SignatureScene } from "./SignatureScene";
export { ArchFrame, Divider, EventIcon, InfoIcon, Mandala } from "./ornaments";

export const overrides: ThemeOverrides = { Hero };

export const theme = {
  name: "Coastal Editorial",
  /** White frangipani and azulejo blues. */
  petalColors: ["#ffffff", "#B5172B", "#ffffff", "#D9465A", "#F2C2C8", "#dce5f7"],
} as const;
