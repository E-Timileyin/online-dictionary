/*
 * Home — welcome hero, word of the day and word collections.
 */

import { FaShuffle } from "react-icons/fa6";
import { paths } from "../lib/routes";
import Panel from "./Panel";
import { COLLECTIONS, randomWord, wordOfTheDay } from "../lib/collections";

const PREVIEW = 6;

/** The dashboard. */
export default function Home({ onSelect }) {
  const daily = wordOfTheDay();

  return (
    <div className="mt-8 space-y-7">
      <Panel className="p-6 sm:p-8">
        <p className="text-sm font-bold tracking-widest text-accent uppercase">Word of the day</p>
        <h1 className="mt-3 text-4xl leading-tight font-bold wrap-anywhere sm:text-5xl">{daily.word}</h1>
        <p className="mt-2 max-w-xl text-base sm:text-lg">{daily.gloss}</p>
        <div className="mt-5 flex flex-wrap gap-3 text-sm font-bold">
          <button type="button" onClick={() => onSelect(daily.word)} className="rounded-full bg-accent px-5 py-2.5 text-on-accent">
            Explore this word
          </button>
          <button type="button" onClick={() => onSelect(randomWord())} className="flex items-center gap-2 rounded-full border border-white/50 px-5 py-2.5 hover:border-accent hover:text-accent">
            <FaShuffle className="size-4" aria-hidden />
            Surprise me
          </button>
        </div>
      </Panel>

      <div className="grid gap-7 md:grid-cols-2">
        {COLLECTIONS.map((collection) => (
          <Panel key={collection.id} stripe={collection.stripe} className="flex flex-col p-5 sm:p-6">
            <h2 className="flex items-center gap-2.5 text-lg font-bold">
              <collection.icon className="size-5 shrink-0 text-accent" aria-hidden />
              <a href={paths.collection(collection.id)} className="hover:text-accent hover:underline">
                {collection.title}
              </a>
            </h2>
            <p className="mt-1.5 text-sm text-muted">{collection.blurb}</p>
            <ul className="mt-auto flex flex-wrap gap-2 pt-4">
              {collection.words.slice(0, PREVIEW).map((word) => (
                <li key={word}>
                  <button
                    type="button"
                    onClick={() => onSelect(word)}
                    className="rounded-full bg-white px-3.5 py-1.5 text-sm text-[#10162f] transition hover:-translate-y-0.5 hover:bg-accent"
                  >
                    {word}
                  </button>
                </li>
              ))}
            </ul>
            <a href={paths.collection(collection.id)} className="mt-4 self-start text-sm font-bold text-accent hover:underline">
              See all {collection.words.length} words
            </a>
          </Panel>
        ))}
      </div>
    </div>
  );
}
