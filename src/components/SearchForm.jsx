/*
 * SearchForm — word input, search button and empty-input message.
 */

import { useRef } from "react";
import { SearchIcon } from "./Icons";

/** Search box with validation. */
export default function SearchForm({ value, onChange, onSearch, isEmpty }) {
  const inputRef = useRef(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    const submitted = onSearch(value);
    // Blur closes the on-screen keyboard on mobile
    if (submitted) inputRef.current.blur();
    else inputRef.current.focus();
  };

  return (
    <>
      <form className="relative mt-(--search-gap)" role="search" noValidate onSubmit={handleSubmit}>
        <label className="sr-only" htmlFor="search-input">
          Search for a word
        </label>
        <input
          ref={inputRef}
          id="search-input"
          type="text"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Search for any word..."
          maxLength={60}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck="false"
          enterKeyHint="search"
          aria-invalid={isEmpty}
          aria-describedby={isEmpty ? "search-error" : undefined}
          className="block h-(--search-h) w-full rounded-[13px] border-[1.5px] border-input-border bg-input-bg pr-12 pl-4 text-sm font-bold text-heading outline-none transition-colors placeholder:text-muted aria-invalid:border-error"
        />
        <button
          type="submit"
          aria-label="Search"
          className="absolute inset-y-0 right-0 grid w-12 place-items-center rounded-r-[13px] text-accent"
        >
          <SearchIcon />
        </button>
      </form>

      {isEmpty && (
        <p id="search-error" role="alert" className="mt-2 text-error">
          Whoops, can’t be empty…
        </p>
      )}
    </>
  );
}
