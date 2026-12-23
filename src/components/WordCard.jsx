/*
 * WordCard — one word with a short definition and a link to its full page.
 */

import { FaArrowRight, FaXmark } from "react-icons/fa6";
import { useEffect, useState } from "react";
import { fetchWord } from "../lib/api";
import { knownGloss, rememberGloss } from "../lib/glosses";
import { paths } from "../lib/routes";
import Panel from "./Panel";

/** A known definition, or one fetched for words we have not seen yet. */
function useGloss(word) {
  const [gloss, setGloss] = useState(() => knownGloss(word));

  useEffect(() => {
    if (gloss) return;
    const controller = new AbortController();

    fetchWord(word, controller.signal).then(
      (entry) => {
        rememberGloss(entry);
        setGloss(entry.meanings[0].definitions[0].definition);
      },
      () => !controller.signal.aborted && setGloss("Definition unavailable right now."),
    );
    return () => controller.abort();
  }, [word, gloss]);

  return gloss;
}

/** Word, definition and link. */
export default function WordCard({ word, stripe, removeLabel, onRemove }) {
  const gloss = useGloss(word);

  return (
    <Panel as="li" stripe={stripe} className="flex flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <h2 className="min-w-0 text-xl font-bold wrap-anywhere">{word}</h2>
        {onRemove && (
          <button
            type="button"
            onClick={() => onRemove(word)}
            aria-label={removeLabel}
            className="-mt-1 -mr-1 grid size-8 shrink-0 place-items-center rounded-full text-muted hover:text-accent"
          >
            <FaXmark className="size-4" aria-hidden />
          </button>
        )}
      </div>
      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{gloss ?? "Loading definition…"}</p>
      <div className="mt-auto pt-4">
        <a href={paths.word(word)} className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-bold text-on-accent">
          View details
          <FaArrowRight className="size-4" aria-hidden />
          <span className="sr-only">for {word}</span>
        </a>
      </div>
    </Panel>
  );
}
