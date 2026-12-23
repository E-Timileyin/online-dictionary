/*
 * Dictionary data helpers — turns the raw API entries into one predictable object.
 */

/** Trimmed string, or "" for anything else. */
const cleanText = (value) => (typeof value === "string" ? value.trim() : "");

const toArray = (value) => (Array.isArray(value) ? value : []);

/** Remove empty values and duplicates (case-insensitive), preserving order. */
function uniqueWords(words, exclude = "") {
  const seen = new Set([exclude.toLowerCase()]);

  return words.map(cleanText).filter((word) => {
    const key = word.toLowerCase();
    if (!word || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/** Safe absolute http(s) URL, or null. */
function toSafeUrl(value) {
  let raw = cleanText(value);
  if (!raw) return null;
  if (raw.startsWith("//")) raw = `https:${raw}`;

  try {
    const url = new URL(raw);
    return ["https:", "http:"].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}

/* ================= Normalise ================= */

/** Build the shape the components render, so they never deal with undefined values. */
export function normalizeEntries(entries, fallbackWord) {
  const word = entries.map((entry) => cleanText(entry.word)).find(Boolean) || fallbackWord;
  const phonetics = entries.flatMap((entry) => toArray(entry.phonetics));

  const phonetic =
    entries.map((entry) => cleanText(entry.phonetic)).find(Boolean) ||
    phonetics.map((item) => cleanText(item?.text)).find(Boolean) ||
    "";

  const audioUrl = phonetics.map((item) => toSafeUrl(item?.audio)).find(Boolean) || null;

  const meanings = entries
    .flatMap((entry) => toArray(entry.meanings))
    .map((meaning) => {
      const raw = toArray(meaning.definitions);
      // The API puts related words on the meaning, the definition, or both
      const related = (key) =>
        uniqueWords([...toArray(meaning[key]), ...raw.flatMap((item) => toArray(item?.[key]))], word);

      return {
        partOfSpeech: cleanText(meaning.partOfSpeech),
        definitions: raw
          .map((item) => ({ definition: cleanText(item?.definition), example: cleanText(item?.example) }))
          .filter((item) => item.definition),
        synonyms: related("synonyms"),
        antonyms: related("antonyms"),
      };
    })
    .filter((meaning) => meaning.definitions.length > 0);

  const sourceUrls = [
    ...new Set(entries.flatMap((entry) => toArray(entry.sourceUrls)).map(toSafeUrl).filter(Boolean)),
  ];

  return { word, phonetic, audioUrl, meanings, sourceUrls };
}
