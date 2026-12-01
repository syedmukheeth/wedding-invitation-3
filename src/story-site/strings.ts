import type { ImageAsset, Lang, Localized } from "@/engine/types";
import type { CardTheme } from "@/story/ShareCard";

/**
 * Design 3 story wording (Goan Catholic wedding, NRI families, Panjim).
 * Slots: {call} = what the family calls the guest ("Aunty Lavina"), {name}, {seats}, {time}.
 * Scripture is the World English Bible (public domain).
 */
export const S = {
  largeText: { en: "Large text" },
  /** Label of the language switch, keyed by the language it switches TO. */
  switchTo: {} as Partial<Record<Lang, string>>,

  // The reveal.
  to: { en: "For" },
  withFamily: { en: "{name} and family" },
  everyone: { en: "Our family and friends" },
  pull: { en: "Untie the ribbon" },
  open: { en: "Open your invitation" },

  // Frame labels.
  f: {
    forYou: { en: "For you" },
    elder: { en: "Granny" },
    memory: { en: "You were there" },
    story: { en: "Our story" },
    invocation: { en: "Holy Matrimony" },
    families: { en: "The families" },
    role: { en: "Your role" },
    seat: { en: "Your seat" },
    card: { en: "Your card" },
    blessing: { en: "Your blessing" },
    end: { en: "With love" },
  },

  forYouCall: { en: "{call}, this one is for you." },
  forYouPlain: { en: "This one is for you." },
  forYouSub: { en: "Joel and Sara are coming home to Goa to get married." },

  // The eldest of the family. Replace `audio` with a real recording; never a synthetic voice.
  elder: {
    who: { en: "Granny" },
    name: { en: "Mrs. Philomena D’Souza" },
    line: {
      en: "My child, Joel is getting married in our church, where his grandfather and I were married. Come home for it. I am keeping a place for you.",
    },
    audio: undefined as string | undefined,
  },

  memoryDefault: {
    en: "Every Christmas photo of ours has you in it. The best one is still to be taken.",
  },
  memorySub: { en: "Come home for it." },

  storyTitle: { en: "How it began" },

  grace: { en: "By the grace of God" },
  matrimony: { en: "Holy Matrimony" },
  verse: { en: "Love is patient and is kind. It bears all things, believes all things, hopes all things, and endures all things." },
  verseRef: { en: "1 Corinthians 13:4, 7" },
  requestCall: { en: "request the honour of your presence, {call}." },
  request: { en: "request the honour of your presence." },
  sonOf: { en: "son of" },
  daughterOf: { en: "daughter of" },
  yourTime: { en: "That is {time} where you are." },

  roleTitle: { en: "Your official title" },
  roleSub: { en: "Duties begin on {date}. No leave sanctioned." },

  eventCall: { en: "{call}, we begin at {time}." },
  eventPlain: { en: "We begin at {time}." },

  seatsKept: { en: "{call}, we have kept {seats} seats for you." },
  seatKept: { en: "{call}, we have kept a seat for you." },
  seatsPlain: { en: "We have kept {seats} seats for you." },
  seatYes: { en: "The bells are ringing for you. See you in Goa." },

  cardTitle: { en: "We made this for you to post." },
  invited: { en: "I'M INVITED" },
  share: { en: "Post to your story" },
  save: { en: "Save image" },
  saved: { en: "Saved" },

  blessingTitle: { en: "Leave them a blessing" },
  blessingPrompt: { en: "One wish for Joel and Sara's home. We will read them all at the reception." },
  record: { en: "Record your voice" },
  stop: { en: "Stop" },
  again: { en: "Record again" },
  orType: { en: "Or write it" },
  sendBlessing: { en: "Send blessing" },
  blessingThanks: { en: "Thank you. Every blessing will play for them at the reception." },

  replay: { en: "Watch again" },
  madeBy: { en: "Made with love by {brand}" },
} satisfies Record<string, unknown>;

/** Titles by relation, for samples when the family has not chosen one. */
export function defaultRole(relation: string | null): Localized {
  const r = (relation ?? "").toLowerCase();
  if (/granny|grandpa|grandma|avo|avó|nana|nani/.test(r)) return { en: "Chief Blessing Officer" };
  if (/uncle|aunty|aunt|tio|tia|godfather|godmother|padrinho|madrinha/.test(r)) return { en: "Chief Toast Officer" };
  if (/cousin|bro|brother|sis|sister|friend|buddy|mate/.test(r)) return { en: "Official Roce Anointer" };
  return { en: "Guest of Honour" };
}

const photo = (src: string, focus = "50% 50%", width = 1400, height = 1866): ImageAsset => ({
  src: `/photos/${src}`,
  alt: { en: "" },
  width,
  height,
  focus,
});

/** Pictures by frame: the Panjim church, its sky, old paper. */
export const PICS = {
  forYou: photo("church-sky.webp", "50% 40%"),
  elder: photo("church.webp", "50% 40%", 1400, 933),
  album: [photo("church.webp", "50% 40%", 1400, 933), photo("church-sky.webp", "50% 30%"), photo("church.webp", "20% 50%", 1400, 933)],
  story: [photo("church-sky.webp", "50% 70%"), photo("church.webp", "70% 40%", 1400, 933), photo("church-sky.webp", "50% 20%"), photo("church.webp", "30% 50%", 1400, 933)],
  invocation: photo("church-sky.webp", "50% 40%"),
  blessing: photo("church-sky.webp", "50% 60%"),
  end: photo("church.webp", "50% 40%", 1400, 933),
  /** Fallbacks for functions without their own photo. */
  events: {
    roce: photo("church.webp", "80% 50%", 1400, 933),
    matrimony: photo("church-sky.webp", "50% 40%"),
    reception: photo("church.webp", "50% 70%", 1400, 933),
    brunch: photo("church-sky.webp", "50% 80%"),
  } as Record<string, ImageAsset>,
};

export const CARD_THEME: CardTheme = {
  bg: "#0f2436",
  ink: "#f4efe4",
  ink2: "#c9cfd6",
  accent: "#e07a5f",
  display: "--font-playfair",
  hand: "--font-pinyon",
  local: "--font-geist",
  photo: "/photos/church-sky.webp",
};

/** The card's top line. */
export const CARD_TOP = "Holy Matrimony";
