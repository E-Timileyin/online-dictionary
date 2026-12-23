/*
 * Glosses — one-line definitions for word cards.
 * Group words are written here; others are remembered from earlier lookups.
 */

/* ================= Built-in definitions ================= */

/** Keyed by lower-case word. */
const BUILT_IN = {
  // Most common
  time: "The ongoing passage of events, measured in hours, days and years.",
  people: "Human beings in general, or a particular group of them.",
  water: "The clear liquid that falls as rain and fills rivers and seas.",
  friend: "Someone you know well, like and trust.",
  happy: "Feeling or showing pleasure and contentment.",
  house: "A building for people to live in.",
  life: "The state of being alive, or the time between birth and death.",
  day: "A period of twenty-four hours, or the part of it that is light.",
  world: "The earth and everyone and everything on it.",
  work: "Effort put into getting something done, often as a job.",
  home: "The place where you live and feel you belong.",
  family: "People related to one another by birth, marriage or adoption.",
  love: "A deep feeling of affection and care.",
  good: "Of a high standard, pleasing or morally right.",
  make: "To create or produce something, or cause it to happen.",
  think: "To use your mind to form ideas, opinions or judgements.",
  light: "The brightness that lets us see; also, not heavy.",
  book: "A set of written or printed pages bound together.",
  food: "Anything eaten to keep the body alive and growing.",
  school: "A place where people, especially children, are taught.",

  // Uncommon gems
  petrichor: "The pleasant smell of rain falling on dry ground.",
  susurrus: "A soft whispering or rustling sound.",
  defenestration: "The act of throwing someone or something out of a window.",
  quixotic: "Idealistic in a way that is not practical.",
  zephyr: "A light, gentle breeze.",
  mellifluous: "Sweet and smooth to listen to.",
  sesquipedalian: "Using very long words; (of a word) very long.",
  crepuscular: "Relating to twilight; active at dawn and dusk.",
  gloaming: "The dim light just after sunset; dusk.",
  limpid: "Perfectly clear and transparent.",
  absquatulate: "To leave suddenly, or make off with something.",
  collywobbles: "A nervous, fluttery feeling in the stomach.",
  sonorous: "Deep, rich and full in sound.",
  perspicacious: "Quick to notice and understand things.",
  obfuscate: "To make something deliberately unclear.",
  lugubrious: "Sad and gloomy, often in an exaggerated way.",
  pusillanimous: "Lacking courage; timid.",
  sycophant: "A person who flatters the powerful to gain advantage.",
  recalcitrant: "Stubbornly unwilling to obey or cooperate.",
  borborygmus: "The rumbling noise made by the stomach or intestines.",

  // Beautiful sounds
  serendipity: "Finding something good without looking for it.",
  luminous: "Giving off light; bright or glowing.",
  solitude: "The state of being alone, often peacefully.",
  wanderlust: "A strong desire to travel.",
  ephemeral: "Lasting only a very short time.",
  nostalgia: "A warm longing for the past.",
  aurora: "Coloured lights in the night sky near the poles; also the dawn.",
  halcyon: "Calm and happy, especially of a time remembered fondly.",
  eloquence: "Fluent and persuasive speaking or writing.",
  cascade: "A small waterfall, or something pouring down like one.",
  lullaby: "A soft song that helps a child fall asleep.",
  ethereal: "Extremely delicate and light, as if not of this world.",
  twilight: "The soft light between sunset and night.",
  dulcet: "Sweet and soothing to hear.",
  melody: "A pleasing sequence of musical notes; a tune.",
  bliss: "Perfect happiness.",
  radiance: "Warm, glowing light or happiness.",
  whisper: "To speak very softly, using breath rather than voice.",
  lagoon: "A shallow lake separated from the sea by sand or reef.",
  willow: "A tree with long, narrow leaves and often drooping branches.",

  // Tricky spellings
  necessary: "Needed; essential. One c, two s's.",
  rhythm: "A regular, repeated pattern of sound or movement.",
  queue: "A line of people or things waiting their turn.",
  conscience: "Your inner sense of right and wrong.",
  receipt: "A written record that something was paid for or received.",
  knight: "A mounted warrior of the Middle Ages, or a man given the title Sir.",
  accommodate: "To provide room or lodging for. Two c's, two m's.",
  separate: "Apart or distinct; to move apart. There is “a rat” in it.",
  definitely: "Without any doubt. It contains “finite”.",
  embarrass: "To make someone feel awkward or ashamed.",
  occurrence: "Something that happens. Two c's, two r's.",
  privilege: "A special right or advantage.",
  maintenance: "The work of keeping something in good condition.",
  bureaucracy: "Government or management by officials and many rules.",
  entrepreneur: "A person who starts a business, taking on the risk.",
  hierarchy: "A system that ranks people or things by level.",
  questionnaire: "A set of written questions used to collect information.",
  surveillance: "Close watching of a person or place.",
  handkerchief: "A small square of cloth for wiping the nose or face.",
  pharaoh: "A ruler of ancient Egypt.",
};

/* ================= Remembered definitions ================= */

const STORAGE_KEY = "dictionary:glosses";

function readSaved() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {};
  } catch {
    return {};
  }
}

/** The definition we already have for a word, or null. */
export function knownGloss(word) {
  const key = word.toLowerCase();
  return Object.hasOwn(BUILT_IN, key) ? BUILT_IN[key] : (readSaved()[key] ?? null);
}

/** Keep the first definition of a looked-up entry for its card. */
export function rememberGloss(entry) {
  const definition = entry.meanings[0]?.definitions[0]?.definition;
  if (!definition) return;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...readSaved(), [entry.word.toLowerCase()]: definition }));
  } catch {
    // Storage blocked or full: the card will fetch it again
  }
}
