/*
 * API client — asks our Express server for a word and labels any failure.
 */

import { normalizeEntries } from "./dictionary";

/** Error with a type of "not-found", "network" or "service". */
export class DictionaryError extends Error {
  constructor(type) {
    super(type);
    this.name = "DictionaryError";
    this.type = type;
  }
}

/** Look up a word. Throws DictionaryError, or AbortError when cancelled. */
export async function fetchWord(word, signal) {
  let response;
  try {
    response = await fetch(`/api/define?word=${encodeURIComponent(word)}`, { signal });
  } catch (error) {
    if (error.name === "AbortError") throw error;
    throw new DictionaryError("network");
  }

  if (response.status === 404) throw new DictionaryError("not-found");
  if (response.status === 504) throw new DictionaryError("network");
  if (!response.ok) throw new DictionaryError("service");

  let data;
  try {
    data = await response.json();
  } catch (error) {
    if (error.name === "AbortError") throw error;
    throw new DictionaryError("service");
  }

  if (!Array.isArray(data) || data.length === 0) throw new DictionaryError("not-found");

  const entry = normalizeEntries(data, word);
  if (entry.meanings.length === 0) throw new DictionaryError("not-found");
  return entry;
}
