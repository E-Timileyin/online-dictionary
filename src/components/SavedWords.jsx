/*
 * SavedWords — the favourites or history page, one card per word.
 */

import { STRIPES } from "./Panel";
import WordCard from "./WordCard";

const VIEWS = {
  favourites: { title: "Favourites", empty: "Tap the heart beside a word to save it here.", stripe: STRIPES.pink },
  history: { title: "History", empty: "Words you look up will appear here.", stripe: STRIPES.green },
};

/** List of saved word cards. */
export default function SavedWords({ view, words, onRemove, onClear }) {
  const { title, empty, stripe } = VIEWS[view];

  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-heading">{title}</h1>
        {words.length > 0 && (
          <button type="button" onClick={onClear} className="text-sm underline">
            Clear {title.toLowerCase()}
          </button>
        )}
      </div>

      {words.length === 0 ? (
        <p className="mt-4">{empty}</p>
      ) : (
        <ul className="mt-6 grid gap-7 sm:grid-cols-2 xl:grid-cols-3">
          {words.map((word) => (
            <WordCard
              key={word}
              word={word}
              stripe={stripe}
              removeLabel={`Remove ${word} from ${title.toLowerCase()}`}
              onRemove={onRemove}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
