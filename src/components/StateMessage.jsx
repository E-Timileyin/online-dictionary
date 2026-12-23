/*
 * StateMessage — loading spinner and error states.
 */

import Panel, { STRIPES } from "./Panel";

const MESSAGES = {
  "not-found": {
    title: "No Definitions Found",
    text: (word) => `Sorry, we couldn’t find definitions for “${word}”. Check the spelling or try searching for another word.`,
  },
  network: {
    title: "Connection Problem",
    text: () => "We couldn’t reach the dictionary service. Please check your internet connection and try again.",
  },
  service: {
    title: "Something Went Wrong",
    text: () => "The dictionary service isn’t responding as expected right now. Please try again in a moment.",
  },
};

/** Spinner shown while a word loads. */
export function Loader({ word }) {
  return (
    <div className="mt-8">
    <Panel as="div" role="status" className="flex items-center gap-3 p-7 text-base">
      <span
        aria-hidden="true"
        className="size-4 animate-spin rounded-full border-2 border-accent-soft border-t-accent motion-reduce:[animation-duration:1.6s]"
      />
      <span className="min-w-0 wrap-anywhere">Looking up “{word}”…</span>
    </Panel>
    </div>
  );
}

/** Explains what went wrong, with retry where it helps. */
export function ErrorMessage({ type, word, onRetry }) {
  const { title, text } = MESSAGES[type] ?? MESSAGES.service;

  return (
    <div className="mt-8">
    <Panel as="div" role="alert" stripe={STRIPES.pink} className="px-6 py-10 text-center wrap-anywhere">
      <h2 className="text-(length:--fs-pos) font-bold text-heading">{title}</h2>
      <p className="mx-auto mt-3 max-w-md text-sm leading-normal text-muted">{text(word)}</p>
      {type !== "not-found" && (
        <button type="button" onClick={onRetry} className="mt-5 rounded-full bg-accent-soft px-5 py-2 font-bold text-accent">
          Try again
        </button>
      )}
    </Panel>
    </div>
  );
}
