/*
 * Source — links to where the definitions came from.
 */

import { ExternalIcon } from "./Icons";
import Panel, { STRIPES } from "./Panel";

/** Links to the definitions' source. */
export default function Source({ urls }) {
  if (urls.length === 0) return null;

  return (
    <Panel as="footer" stripe={STRIPES.blue} className="p-6 text-xs sm:px-9">
      <p>Source</p>
      <ul className="mt-1.5 space-y-1">
        {urls.map((url) => (
          <li key={url}>
            <a href={url} target="_blank" rel="noopener noreferrer" className="group inline-flex max-w-full items-center gap-1.5">
              <span className="underline-offset-2 wrap-anywhere group-hover:underline">{url}</span>
              <ExternalIcon />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
