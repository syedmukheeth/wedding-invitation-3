import type { WeddingConfig } from "@/engine/types";

/*
 * Design 3 sample: a Goan Catholic wedding for a couple who live in Toronto.
 * Fictional couple and families. The church is real: Our Lady of the Immaculate Conception, Panjim.
 * Scripture is from the public-domain World English Bible.
 */

const MAPS = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export const wedding: WeddingConfig = {
  id: "joel-and-sara",
  sample: true,
  languages: ["en"],
  timeZone: "Asia/Kolkata",
  utcOffset: "+05:30",
  tzLabel: "IST",
  weddingDate: "2027-02-06",

  couple: {
    a: { short: { en: "Joel" }, full: { en: "Joel D’Souza" } },
    b: { short: { en: "Sara" }, full: { en: "Sara Fernandes" } },
    hashtag: "#JoelAndSaraInGoa",
  },

  preludeClip: { src: "/clips/church-lights.mp4", poster: "/clips/church-lights.webp", focus: "50% 50%" },
  prelude: { line: { en: "Love is patient, love is kind. It always protects, always trusts, always hopes." }, sub: { en: "1 Corinthians 13" } },
  heroImage: {
    src: "/photos/church.webp",
    alt: { en: "Our Lady of the Immaculate Conception, Panjim" },
    width: 1400,
    height: 933,
    focus: "50% 40%",
  },
  city: { en: "Panjim, Goa" },

  invitation: {
    en: "Together with their families, Joel and Sara invite you to the celebration of their marriage, at home in Goa.",
  },
  blessings: {
    en: "With the blessings of Mrs. Philomena D’Souza and the late Mr. Joseph D’Souza, and Mr. and Mrs. Agnelo Fernandes",
  },
  families: [
    {
      label: { en: "The groom’s family" },
      parents: { en: "Mr. Anthony and Mrs. Lavina D’Souza, Toronto and Margao" },
      child: { en: "Joel D’Souza" },
    },
    {
      label: { en: "The bride’s family" },
      parents: { en: "Mr. Francis and Mrs. Rita Fernandes, Toronto and Panjim" },
      child: { en: "Sara Fernandes" },
    },
  ],

  portraits: [],
  milestones: [],

  events: [
    {
      id: "roce",
      name: { en: "Roce" },
      dayOffset: -2,
      start: "16:00",
      end: "19:00",
      venue: { name: { en: "The Fernandes home" }, address: { en: "Fontainhas, Panjim" }, mapsUrl: MAPS("Fontainhas Panjim Goa") },
      dressCode: { en: "Whites you do not mind getting wet" },
      icon: "haldi",
      what: { en: "On the eve of the wedding, family anoint the bride with coconut milk and oil while the women sing old Konkani ovi. It is messy, loud, and the most Goan hour of the whole wedding." },
      yourPart: { en: "Wear white you don’t mind getting wet. Join the singing; the words come easily by the third verse." },
      clip: { src: "/clips/flowers.mp4", poster: "/clips/flowers.webp", focus: "50% 50%" },
      note: { en: "The traditional coconut-milk blessing. Family and close friends." },
    },
    {
      id: "matrimony",
      name: { en: "Holy Matrimony" },
      dayOffset: 0,
      start: "15:30",
      end: "16:45",
      venue: {
        name: { en: "Our Lady of the Immaculate Conception Church" },
        address: { en: "Church Square, Panjim, Goa" },
        mapsUrl: MAPS("Our Lady of the Immaculate Conception Church Panjim"),
      },
      dressCode: { en: "Formal, shoulders covered in church" },
      icon: "church",
      what: { en: "A Nuptial Mass at the white church above Panjim. The bride walks in with her father, the couple make their vows and exchange rings, receive the nuptial blessing and sign the register." },
      yourPart: { en: "Please be seated by 3:15 PM; the doors close when the bride arrives. Shoulders covered inside the church, and phones away during the vows." },
      clip: { src: "/clips/altar.mp4", poster: "/clips/altar.webp", focus: "50% 50%" },
      signature: true,
      steps: [
        { name: { en: "The entrance" }, time: "15:30", what: { en: "The bride walks up the aisle with her father." } },
        { name: { en: "The readings" }, what: { en: "Family read from scripture, including 1 Corinthians 13." } },
        { name: { en: "Vows and rings" }, what: { en: "The couple make their promises before God and exchange rings." } },
        { name: { en: "Nuptial blessing" }, what: { en: "The priest blesses the marriage." } },
        { name: { en: "Signing the register" }, what: { en: "The couple sign with two witnesses, then walk out married." } },
      ],
    },
    {
      id: "reception",
      name: { en: "Reception" },
      dayOffset: 0,
      start: "19:30",
      end: "23:30",
      venue: { name: { en: "Sea Breeze Lawns" }, address: { en: "Candolim, North Goa" }, mapsUrl: MAPS("Candolim Beach Goa") },
      dressCode: { en: "Beach formal, flat shoes for the lawn" },
      icon: "reception",
      what: { en: "Dinner on the lawns by the sea, the couple’s first dance, the cake, and the Saúde: the toast to the couple, sung and raised with port wine. Then the brass band takes over." },
      yourPart: { en: "Raise your glass when the Saúde is called, and keep flat shoes on for the band." },
      clip: { src: "/clips/toast.mp4", poster: "/clips/toast.webp", focus: "50% 50%" },
      steps: [
        { name: { en: "Grand entry" }, time: "19:30", what: { en: "The couple arrive to the brass band." } },
        { name: { en: "The Saúde" }, time: "20:30", what: { en: "The toast to the couple, with the toast song." } },
        { name: { en: "First dance and cake" }, time: "21:00", what: { en: "Then the floor is open to everyone." } },
      ],
      note: { en: "Dinner, a first dance and a long night of Goan music." },
    },
    {
      id: "brunch",
      name: { en: "Sunday Brunch" },
      dayOffset: 1,
      start: "11:30",
      end: "14:00",
      venue: { name: { en: "A courtyard café in Fontainhas" }, address: { en: "Fontainhas, Panjim" }, mapsUrl: MAPS("Fontainhas Panjim") },
      dressCode: { en: "Easy linen" },
      icon: "brunch",
      what: { en: "A slow Sunday with both families in a Fontainhas courtyard: pão, sorpotel, coffee and last night’s stories." },
      yourPart: { en: "Come as you are. Nothing to plan." },
      clip: { src: "/clips/goa-sea.mp4", poster: "/clips/goa-sea.webp", focus: "50% 50%" },
    },
  ],

  gallery: [],

  info: [
    {
      icon: "plane",
      title: { en: "Flying in" },
      body: {
        en: "Fly into Mopa (GOX) in the north or Dabolim (GOI) in the south. Both are about 40 minutes from Panjim. Send us your flights and we will arrange cars.",
      },
    },
    {
      icon: "info",
      title: { en: "Visas" },
      body: {
        en: "Guests on foreign passports need an Indian e-Visa; apply at least two weeks ahead. OCI cardholders do not need a visa.",
      },
      link: { label: { en: "Official e-Visa website" }, href: "https://indianvisaonline.gov.in/evisa/" },
    },
    {
      icon: "hotel",
      title: { en: "Where to stay" },
      body: { en: "A block of rooms is held in Panjim from 4 to 8 February. Ask us for the booking code." },
    },
    {
      icon: "weather",
      title: { en: "Goa in February" },
      body: { en: "Dry and sunny, around 32°C in the day and 21°C at night. Light fabrics and sunscreen." },
    },
    {
      icon: "gift",
      title: { en: "Gifts" },
      body: { en: "Your presence is our present. If you would like to give something, a note for our honeymoon fund is welcome." },
    },
  ],

  rsvp: { enabled: true, deadlineDaysBefore: 30, maxGuests: 4 },
  closing: { en: "We can’t wait to celebrate with you" },
  signOff: { en: "With love, Joel and Sara" },
};
