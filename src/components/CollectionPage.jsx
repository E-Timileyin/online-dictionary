/*
 * CollectionPage — every word in one group, one card each.
 */

import WordCard from "./WordCard";

/** Heading and a card for each word. */
export default function CollectionPage({ collection: { title, blurb, stripe, icon: Icon, words } }) {
  return (
    <section>
      <h1 className="flex items-center gap-3 text-2xl font-bold text-heading">
        <Icon className="size-6 shrink-0" aria-hidden />
        {title}
      </h1>
      <p className="mt-1.5 text-sm">
        {blurb} {words.length} words.
      </p>

      <ul className="mt-6 grid gap-7 sm:grid-cols-2 xl:grid-cols-3">
        {words.map((word) => (
          <WordCard key={word} word={word} stripe={stripe} />
        ))}
      </ul>
    </section>
  );
}
