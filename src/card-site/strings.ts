import type { Lang, Localized } from "@/engine/types";

/**
 * Design 3 card wording: a Goan Catholic Nuptial Mass card, hosted by the couple with their families (NRI style).
 * See wedding-culture-guide, christian.md, "Card anatomy". Scripture is the World English Bible (public domain).
 */
export const CARD_LANGS = ["en"] as const satisfies readonly Lang[];

export const S = {
  leaves: [{ en: "Invitation" }, { en: "Celebrations" }, { en: "Order of service" }, { en: "For you" }],
  to: { en: "To" },
  open: { en: "Open the invitation" },
  with: { en: "and" },
  largeText: { en: "Large text" },
  travel: { en: "Travel, visas and stay" },
  turn: { en: "Turn the page" },
  /** Label of the language switch, keyed by the language it switches TO. */
  switchTo: {} as Partial<Record<Lang, string>>,

  grace: { en: "By the grace of God" },
  together: { en: "Together with their families" },
  request: { en: "request the honour of your presence at their Nuptial Mass," },
  sacrament: { en: "to be united in the Sacrament of Holy Matrimony" },
  sonOf: { en: "son of" },
  daughterOf: { en: "daughter of" },
  reception: { en: "Reception" },
  yourTime: { en: "Where you are" },
  verse: {
    en: "Love is patient and is kind. It bears all things, believes all things, hopes all things, and endures all things.",
  },
  verseRef: { en: "1 Corinthians 13:4, 7 (World English Bible)" },

  serviceIntro: { en: "The Nuptial Mass, as it will unfold in church." },
  service: [
    { title: { en: "The entrance" }, text: { en: "The bride walks in with her father; the congregation stands." } },
    { title: { en: "Liturgy of the Word" }, text: { en: "Readings chosen by the couple, including 1 Corinthians 13." } },
    { title: { en: "The vows and the rings" }, text: { en: "Joel and Sara give their consent before God and the Church." } },
    { title: { en: "The nuptial blessing" }, text: { en: "The priest blesses the newly married couple." } },
    { title: { en: "Holy Communion" }, text: { en: "All are welcome to come forward for a blessing." } },
    { title: { en: "Signing of the register" }, text: { en: "The couple and their witnesses sign, and the bells ring." } },
  ],
} satisfies Record<string, Localized | Localized[] | Partial<Record<Lang, string>> | { title: Localized; text: Localized }[]>;

/** "Mr and Mrs D'Souza and family". */
export function addressLine(name: string | null, family: boolean, _lang: Lang) {
  if (!name) return "Family and friends";
  return family ? `${name} and family` : name;
}
