/*
 * Collections — the hand-picked words shown on the welcome screen.
 */

import { FaFire, FaGem, FaMusic, FaPuzzlePiece } from "react-icons/fa6";

/* ================= Word lists ================= */

/** Short glosses are written here so the welcome screen needs no request. */
export const FEATURED = [
  { word: "serendipity", gloss: "Finding something good without looking for it." },
  { word: "petrichor", gloss: "The pleasant smell of rain falling on dry ground." },
  { word: "ephemeral", gloss: "Lasting only a very short time." },
  { word: "mellifluous", gloss: "Sweet and smooth to listen to." },
  { word: "resilience", gloss: "The ability to recover quickly from difficulty." },
  { word: "quixotic", gloss: "Idealistic in a way that is not practical." },
  { word: "eloquent", gloss: "Expressing ideas clearly and persuasively." },
];

/** The four word groups. */
export const COLLECTIONS = [
  {
    title: "Most common",
    id: "common",
    icon: FaFire,
    blurb: "Everyday words with surprisingly many meanings.",
    stripe: "#8fb83a",
    words: [
      "time",
      "people",
      "water",
      "friend",
      "happy",
      "house",
      "life",
      "day",
      "world",
      "work",
      "home",
      "family",
      "love",
      "good",
      "make",
      "think",
      "light",
      "book",
      "food",
      "school",
    ],
  },
  {
    title: "Uncommon gems",
    id: "uncommon",
    icon: FaGem,
    blurb: "Rare words worth slipping into a conversation.",
    stripe: "#4f8fd6",
    words: [
      "petrichor",
      "susurrus",
      "defenestration",
      "quixotic",
      "zephyr",
      "mellifluous",
      "sesquipedalian",
      "crepuscular",
      "gloaming",
      "limpid",
      "absquatulate",
      "collywobbles",
      "sonorous",
      "perspicacious",
      "obfuscate",
      "lugubrious",
      "pusillanimous",
      "sycophant",
      "recalcitrant",
      "borborygmus",
    ],
  },
  {
    title: "Beautiful sounds",
    id: "beautiful",
    icon: FaMusic,
    blurb: "Words that are a pleasure to say out loud.",
    stripe: "#e0b32c",
    words: [
      "serendipity",
      "luminous",
      "solitude",
      "wanderlust",
      "ephemeral",
      "nostalgia",
      "aurora",
      "halcyon",
      "eloquence",
      "cascade",
      "lullaby",
      "ethereal",
      "lagoon",
      "willow",
      "twilight",
      "dulcet",
      "melody",
      "bliss",
      "radiance",
      "whisper",
    ],
  },
  {
    title: "Tricky spellings",
    id: "tricky",
    icon: FaPuzzlePiece,
    blurb: "The ones that catch nearly everyone out.",
    stripe: "#d6577a",
    words: [
      "necessary",
      "rhythm",
      "queue",
      "conscience",
      "receipt",
      "knight",
      "accommodate",
      "separate",
      "definitely",
      "embarrass",
      "occurrence",
      "privilege",
      "maintenance",
      "bureaucracy",
      "entrepreneur",
      "hierarchy",
      "questionnaire",
      "surveillance",
      "handkerchief",
      "pharaoh",
    ],
  },
];

/* ================= Daily and weekly picks ================= */

/** The same word all day, a different one tomorrow. */
export const wordOfTheDay = (date = new Date()) => {
  const day = Math.floor((date.getTime() - date.getTimezoneOffset() * 60000) / 86400000);
  return FEATURED[day % FEATURED.length];
};

const ALL_WORDS = COLLECTIONS.flatMap((collection) => collection.words);

/** Any word from any group. */
export const randomWord = () => ALL_WORDS[Math.floor(Math.random() * ALL_WORDS.length)];

/** Rarely heard words, one per week. */
const WEEKLY = [
  "sesquipedalian",
  "crepuscular",
  "collywobbles",
  "absquatulate",
  "gloaming",
  "susurrus",
  "limpid",
  "petrichor",
];

const DAY_MS = 86400000;

/** This week's word and when the next one arrives (Monday, local time). */
export function weeklyWord(date = new Date()) {
  const localDay = Math.floor((date.getTime() - date.getTimezoneOffset() * 60000) / DAY_MS);
  // Day 0 of the epoch was a Thursday, so shift by 3 to start weeks on Monday
  const week = Math.floor((localDay + 3) / 7);
  const next = new Date(date);
  next.setHours(0, 0, 0, 0);
  next.setDate(next.getDate() + (7 - ((date.getDay() + 6) % 7)));

  return { word: WEEKLY[week % WEEKLY.length], endsAt: next.getTime() };
}

const RARE = COLLECTIONS.find((collection) => collection.id === "uncommon").words;

/* ================= Announcements ================= */

/** What the banner rotates through, each with the time it changes. */
export function announcements(date = new Date()) {
  const weekly = weeklyWord(date);
  const midnight = new Date(date).setHours(24, 0, 0, 0);
  const localDay = Math.floor((date.getTime() - date.getTimezoneOffset() * 60000) / DAY_MS);

  return [
    { text: "Word of the day:", word: wordOfTheDay(date).word, action: "Explore", endsAt: midnight },
    { text: "New word of the week, have you heard it?", word: weekly.word, action: "Learn it", endsAt: weekly.endsAt },
    { text: "Never heard this one? An uncommon word:", word: RARE[localDay % RARE.length], action: "Look it up", endsAt: midnight },
  ];
}
