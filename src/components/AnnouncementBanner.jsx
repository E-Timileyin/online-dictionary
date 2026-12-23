/*
 * AnnouncementBanner — rotating word announcements with a countdown.
 */

import { FaChevronRight, FaXmark } from "react-icons/fa6";
import { useEffect, useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { announcements } from "../lib/collections";

const ROTATE_EVERY_S = 8;

/** Days, hours, minutes and seconds left, each with its unit. */
const timeLeft = (ms) => {
  const seconds = Math.max(0, Math.floor(ms / 1000));
  const parts = [seconds / 86400, (seconds / 3600) % 24, (seconds / 60) % 60, seconds % 60];
  return parts.map((part, i) => `${String(Math.floor(part)).padStart(2, "0")}${"dhms"[i]}`);
};

/** The yellow bar at the top of the page. */
export default function AnnouncementBanner({ onSelect }) {
  const [now, setNow] = useState(() => Date.now());
  const [index, setIndex] = useState(0);
  const [isPaused, setPaused] = useState(false);
  // Closing hides the banner for the rest of the day
  const [closedDay, setClosedDay] = useLocalStorage("dictionary:closed-day", null);

  useEffect(() => {
    let ticks = 0;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = setInterval(() => {
      setNow(Date.now());
      if (isPaused || still) return;
      ticks += 1;
      if (ticks % ROTATE_EVERY_S === 0) setIndex((i) => i + 1);
    }, 1000);
    return () => clearInterval(id);
  }, [isPaused]);

  const date = new Date(now);
  const today = date.toDateString();
  if (closedDay === today) return null;

  const list = announcements(date);
  const { text, word, action, endsAt } = list[index % list.length];
  const parts = timeLeft(endsAt - now);
  const first = Math.min(Math.max(0, parts.findIndex((part) => !part.startsWith("00"))), 2);

  return (
    <aside
      aria-label="Announcements"
      className="relative bg-[#ffd300] text-[#10162f]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="flex items-center justify-center gap-2 px-2 py-2 whitespace-nowrap sm:gap-4 sm:px-4">
        <p className="shrink-0 rounded-md bg-[#fff9e5] px-2 py-1 font-mono text-xs font-bold tabular-nums sm:text-base">
          <span className="sr-only">Time left </span>
          <span className="sm:hidden">{parts.slice(first, first + 2).join(":")}</span>
          <span className="max-sm:hidden">{parts.join(":")}</span>
        </p>
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-bold sm:text-base">
          <span className="min-w-0 shrink-[99] truncate max-md:sr-only">{text}</span>
          <span className="min-w-0 truncate rounded bg-[#f0f0f0] px-1.5 py-0.5 font-mono max-sm:text-xs">{word}</span>
        </p>
        <button type="button" onClick={() => onSelect(word)} className="shrink-0 rounded-md bg-[#3a10e5] px-3 py-1.5 text-xs font-bold text-white sm:px-4 sm:text-sm">
          {action}
        </button>
        <button type="button" onClick={() => setIndex((i) => i + 1)} aria-label="Next announcement" className="grid max-[360px]:hidden size-7 shrink-0 place-items-center rounded-md hover:bg-black/10">
          <FaChevronRight className="size-3.5" aria-hidden />
        </button>
        <button type="button" onClick={() => setClosedDay(today)} aria-label="Close announcements" className="grid size-7 shrink-0 place-items-center rounded-md hover:bg-black/10 sm:ml-2">
          <FaXmark className="size-4" aria-hidden />
        </button>
      </div>
    </aside>
  );
}
