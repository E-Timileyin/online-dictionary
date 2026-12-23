/*
 * App — holds preferences and saved words, and wires search to the results.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import AnnouncementBanner from "./components/AnnouncementBanner";
import CollectionPage from "./components/CollectionPage";
import Header from "./components/Header";
import Home from "./components/Home";
import Meanings from "./components/Meanings";
import SavedWords from "./components/SavedWords";
import SearchForm from "./components/SearchForm";
import Sidebar from "./components/Sidebar";
import Source from "./components/Source";
import { ErrorMessage, Loader } from "./components/StateMessage";
import WordHeading from "./components/WordHeading";
import { useDictionary } from "./hooks/useDictionary";
import { useHashRoute } from "./hooks/useHashRoute";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { useMediaQuery } from "./hooks/useMediaQuery";
import { COLLECTIONS } from "./lib/collections";
import { rememberGloss } from "./lib/glosses";
import { paths } from "./lib/routes";

const HISTORY_LIMIT = 10;
const FONTS = ["sans", "serif", "mono"];

const isWordList = (value) => Array.isArray(value) && value.every((item) => typeof item === "string");

/** Case-insensitive removal from a word list. */
const without = (list, word) => list.filter((item) => item.toLowerCase() !== word.toLowerCase());

/** Root component. */
export default function App() {
  const [theme, setTheme] = useLocalStorage("dictionary:theme", document.documentElement.dataset.theme);
  const [font, setFont] = useLocalStorage("dictionary:font", "sans", (value) => FONTS.includes(value));
  const [history, setHistory] = useLocalStorage("dictionary:history", [], isWordList);
  const [favourites, setFavourites] = useLocalStorage("dictionary:favourites", [], isWordList);

  const [query, setQuery] = useState("");
  const [isEmpty, setEmpty] = useState(false);
  const route = useHashRoute();

  // Large screens remember whether the sidebar was left open; small ones start closed
  const isWide = useMediaQuery("(min-width: 64rem)");
  const [isPinned, setPinned] = useLocalStorage("dictionary:sidebar", true, (value) => typeof value === "boolean");
  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const isMenuOpen = isWide ? isPinned : isDrawerOpen;
  const menuRef = useRef(null);

  const toggleMenu = () => (isWide ? setPinned(!isPinned) : setDrawerOpen(!isDrawerOpen));
  const closeMenu = useCallback(() => {
    if (isWide) setPinned(false);
    else setDrawerOpen(false);
    // The header button reappears on the next frame
    requestAnimationFrame(() => menuRef.current?.focus({ preventScroll: true }));
  }, [isWide, setPinned]);

  const addToHistory = useCallback(
    (found) => {
      rememberGloss(found);
      setHistory((list) => [found.word, ...without(list, found.word)].slice(0, HISTORY_LIMIT));
    },
    [setHistory],
  );
  const { status, word, entry, errorType, search, reset } = useDictionary(addToHistory);

  /* ================= Effects ================= */

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    document.documentElement.dataset.font = font;
  }, [font]);

  const collection = route.page === "collections" ? COLLECTIONS.find((item) => item.id === route.param) : undefined;
  const isSavedView = route.page === "favourites" || route.page === "history";
  const isHome = route.page === "home" || (route.page === "collections" && !collection);

  // The address decides what is on screen
  useEffect(() => {
    window.scrollTo(0, 0);
    setEmpty(false);
    if (route.page === "word") {
      setQuery(route.param);
      search(route.param);
    } else {
      setQuery("");
      reset();
    }
  }, [route, search, reset]);

  useEffect(() => {
    const name =
      entry?.word ?? collection?.title ?? (isSavedView ? route.page[0].toUpperCase() + route.page.slice(1) : null);
    document.title = name ? `${name} | Dictionary App` : "Dictionary App";
  }, [entry, collection, isSavedView, route.page]);

  /* ================= Handlers ================= */

  const handleChange = (value) => {
    setQuery(value);
    if (value.trim()) setEmpty(false);
  };

  /** Open a word's page; repeating the current word looks it up again. */
  const openWord = (next) => {
    const href = paths.word(next);
    if (window.location.hash === href) search(next);
    else window.location.hash = href;
  };

  /** Returns false when there was nothing to search for. */
  const handleSearch = (value) => {
    const next = value.trim();
    setQuery(next);
    setEmpty(!next);
    if (next) openWord(next);
    return Boolean(next);
  };

  const isFavourite = entry ? favourites.some((item) => item.toLowerCase() === entry.word.toLowerCase()) : false;

  const toggleFavourite = () =>
    setFavourites((list) => (isFavourite ? without(list, entry.word) : [entry.word, ...list]));

  const lists = { history: [history, setHistory], favourites: [favourites, setFavourites] };

  /* ================= View ================= */

  return (
    <>
      <div className={`min-h-screen ${isWide && isPinned ? "pl-72" : ""}`}>
        <AnnouncementBanner onSelect={openWord} />

        <Sidebar
          active={window.location.hash && !isHome ? window.location.hash : isHome ? paths.home : null}
          counts={{ favourites: favourites.length, history: history.length }}
          isOpen={isMenuOpen}
          isOverlay={!isWide}
          onClose={closeMenu}
        />

        <div className="min-w-0">
          <Header
            isMenuOpen={isMenuOpen}
            hideMenuButton={isWide && isPinned}
            onToggleMenu={toggleMenu}
            menuRef={menuRef}
            onHome={() => (window.location.hash = paths.home)}
            font={font}
            onFontChange={setFont}
            isDark={theme === "dark"}
            onToggleTheme={() => setTheme(theme === "dark" ? "light" : "dark")}
          />
          <div className="mx-auto w-full max-w-[calc(960px+var(--page-x)*2)] px-(--page-x) pb-[72px]">
            <SearchForm value={query} onChange={handleChange} onSearch={handleSearch} isEmpty={isEmpty} />

            <p className="sr-only" role="status">
              {status === "success" ? `Showing definitions for ${entry.word}` : ""}
            </p>

            <main className="min-h-[200px]" aria-busy={status === "loading"}>
              {isSavedView && (
                <div className="mt-10">
                  <SavedWords
                    view={route.page}
                    words={lists[route.page][0]}
                    onRemove={(word) => lists[route.page][1]((list) => without(list, word))}
                    onClear={() => lists[route.page][1]([])}
                  />
                </div>
              )}

              {collection && (
                <div className="mt-8">
                  <CollectionPage collection={collection} />
                </div>
              )}

              {isHome && <Home onSelect={openWord} />}

              {route.page === "word" && status === "loading" && <Loader word={word} />}

              {route.page === "word" && status === "error" && <ErrorMessage type={errorType} word={word} onRetry={() => search(word)} />}

              {route.page === "word" && status === "success" && (
                <div className="mt-8 space-y-8">
                  <WordHeading
                    word={entry.word}
                    phonetic={entry.phonetic}
                    audioUrl={entry.audioUrl}
                    isFavourite={isFavourite}
                    onToggleFavourite={toggleFavourite}
                  />
                  <Meanings key={entry.word} meanings={entry.meanings} onSelect={openWord} />
                  <Source urls={entry.sourceUrls} />
                </div>
              )}
            </main>
          </div>
        </div>
      </div>
    </>
  );
}
