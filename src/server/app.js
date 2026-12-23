/*
 * API app — proxies word lookups to the Free Dictionary API.
 */

import express from "express";
import { setDefaultAutoSelectFamilyAttemptTimeout } from "node:net";

/* ================= Config ================= */

const API_URL = process.env.DICTIONARY_API_URL || "https://api.dictionaryapi.dev/api/v2/entries/en/";
const TIMEOUT_MS = 8000;
const ATTEMPTS = 2;
const CACHE_TTL_MS = 60 * 60 * 1000;
const CACHE_LIMIT = 500;

/** Letters, numbers, spaces, apostrophes, dots and hyphens, with at least one letter or number. */
const WORD_PATTERN = /^(?=.*[\p{L}\p{N}])[\p{L}\p{M}\p{N}'’ .-]{1,60}$/u;

// Node's 250ms default per connection attempt is too short on slower networks
setDefaultAutoSelectFamilyAttemptTimeout(2000);

const app = express();

/* ================= Upstream ================= */

/** Recent answers by lower-cased word, so repeat lookups are instant. */
const cache = new Map();

/** Fetch from the dictionary API, retrying once on a timeout, network fault or server error. */
async function lookup(word) {
  for (let attempt = 1; ; attempt += 1) {
    try {
      const response = await fetch(API_URL + encodeURIComponent(word), {
        signal: AbortSignal.timeout(TIMEOUT_MS),
        headers: { accept: "application/json", "user-agent": "online-dictionary/1.0" },
      });

      if (response.status === 404) return { status: 404, body: { message: "No definitions found." } };
      if (response.ok) return { status: 200, body: await response.json() };
      console.error(`Upstream answered ${response.status} for "${word}"`);
      if (attempt === ATTEMPTS) return { status: 502, body: { message: "The dictionary service failed." } };
    } catch (error) {
      if (attempt === ATTEMPTS) throw error;
    }
  }
}

/* ================= API ================= */

app.get("/api/define", async (req, res) => {
  const word = typeof req.query.word === "string" ? req.query.word.trim() : "";

  if (!word) return res.status(400).json({ message: "Please enter a word." });
  if (!WORD_PATTERN.test(word)) return res.status(404).json({ message: "No definitions found." });

  const key = word.toLowerCase();
  const hit = cache.get(key);
  if (hit && hit.expires > Date.now()) return res.status(hit.status).json(hit.body);

  try {
    const { status, body } = await lookup(word);

    if (status !== 502) {
      // Maps keep insertion order, so the first key is the oldest
      if (cache.size >= CACHE_LIMIT) cache.delete(cache.keys().next().value);
      cache.set(key, { status, body, expires: Date.now() + CACHE_TTL_MS });
    }
    res.status(status).json(body);
  } catch (error) {
    console.error(`Lookup failed for "${word}":`, error.message);
    // A SyntaxError means the service answered, but not with JSON
    const status = error instanceof SyntaxError ? 502 : 504;
    res.status(status).json({ message: "The dictionary service could not be reached." });
  }
});

export default app;
