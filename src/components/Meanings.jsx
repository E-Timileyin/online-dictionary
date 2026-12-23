/*
 * Meanings — one section per part of speech, with examples, synonyms and antonyms.
 */

import Panel, { STRIPES } from "./Panel";

const ORDER = [STRIPES.blue, STRIPES.green, STRIPES.pink, STRIPES.yellow];

/** Synonym or antonym row; renders nothing when there are no words. */
function RelatedWords({ label, words, onSelect }) {
  if (words.length === 0) return null;

  return (
    <div className="mt-[22px] flex items-baseline gap-3 [&+&]:mt-3">
      <h3 className="shrink-0 text-sm text-muted">{label}</h3>
      <ul className="flex min-w-0 flex-wrap gap-x-3 gap-y-1">
        {words.map((word) => (
          <li key={word}>
            <button
              type="button"
              onClick={() => onSelect(word)}
              aria-label={`Search for ${word}`}
              className="text-left text-[15px] leading-[1.4] text-accent underline-offset-2 wrap-anywhere hover:underline"
            >
              {word}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Definitions grouped by part of speech. */
export default function Meanings({ meanings, onSelect }) {
  return meanings.map((meaning, index) => (
    <Panel key={index} stripe={ORDER[index % ORDER.length]} className="p-5 sm:p-7">
      {meaning.partOfSpeech && (
        <h2 className="flex items-center gap-5 text-(length:--fs-pos) leading-[1.3] font-bold text-heading italic after:h-px after:flex-1 after:bg-divider">
          {meaning.partOfSpeech}
        </h2>
      )}

      <h3 className="mt-[22px] text-sm">Meaning</h3>
      <ul className="mt-2.5 space-y-[9px]">
        {meaning.definitions.map(({ definition, example }, i) => (
          <li
            key={i}
            className="relative pl-[11px] before:absolute before:top-[calc(0.675em-2px)] before:left-px before:size-1 before:rounded-full before:bg-accent"
          >
            <p>{definition}</p>
            {example && <p className="mt-2 text-muted">“{example}”</p>}
          </li>
        ))}
      </ul>

      <RelatedWords label="Synonyms" words={meaning.synonyms} onSelect={onSelect} />
      <RelatedWords label="Antonyms" words={meaning.antonyms} onSelect={onSelect} />
    </Panel>
  ));
}
