/**
 * Theme contract. Every site's src/theme must export these names.
 *
 * Design 3, Coastal Editorial (Goa): porcelain white, deep navy ink, ONE cobalt accent (azulejo).
 * Type: Playfair Display (headings), Geist (text). No gradient text anywhere.
 * Shapes: imagery uses the round chapel arch; buttons and chips are pills; containers and inputs are 16px.
 * Imagery: real church of Our Lady of the Immaculate Conception, real paper, real wax seal. No couple photos.
 */
import type { ThemeOverrides } from "@/engine/components/overrides";
import { Events } from "./Events";
import { Hero } from "./Hero";

export { Intro } from "./Intro";
export { SignatureScene } from "./SignatureScene";
export { ArchFrame, Divider, EventIcon, InfoIcon, Mandala } from "./ornaments";

export const overrides: ThemeOverrides = { Hero, Events };

export const theme = {
  name: "Coastal Editorial",
  /** Frangipani and white petals. */
  petalColors: ["#ffffff", "#fdf3e3", "#f6e2c4", "#dfe8f6", "#f3d7d2"],
} as const;
