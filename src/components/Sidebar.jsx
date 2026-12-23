/*
 * Sidebar — main navigation, opened and closed by the header's menu button.
 * It sits beside the page on large screens and slides over it on small ones.
 */

import { useEffect, useRef } from "react";
import { FaClockRotateLeft, FaHeart, FaHouse, FaBook, FaXmark } from "react-icons/fa6";
import { COLLECTIONS } from "../lib/collections";
import { paths } from "../lib/routes";

/** Navigation links. */
export default function Sidebar({ active, counts, isOpen, isOverlay, onClose }) {
  const closeRef = useRef(null);

  const items = [
    { href: paths.home, label: "Home", icon: FaHouse },
    { href: paths.favourites, label: "Favourites", icon: FaHeart, badge: counts.favourites },
    { href: paths.history, label: "History", icon: FaClockRotateLeft, badge: counts.history },
    ...COLLECTIONS.map(({ id, title, icon }) => ({ href: paths.collection(id), label: title, icon })),
  ];

  // Focus follows the menu button into the sidebar, but not when the page first loads
  const wasOpen = useRef(isOpen);
  useEffect(() => {
    if (isOpen && !wasOpen.current) closeRef.current.focus({ preventScroll: true });
    wasOpen.current = isOpen;
  }, [isOpen]);

  // While it covers the page, Escape closes it
  useEffect(() => {
    if (!isOpen || !isOverlay) return;
    const onKey = (event) => event.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, isOverlay, onClose]);

  return (
    <>
      {isOpen && isOverlay && <div className="fixed inset-0 z-30 bg-black/50" onClick={onClose} />}

      <div
        id="sidebar"
        className={`fixed inset-y-0 left-0 z-40 w-72 max-w-[85vw] overflow-y-auto bg-side px-4 pb-4 text-side-ink duration-200 ${
          isOpen ? "visible translate-x-0 transition-[translate]" : "invisible -translate-x-full transition-[translate,visibility]"
        }`}
      >
        <div className="-mx-4 mb-3 flex h-[65px] items-center gap-4 border-b border-side-active px-4">
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            aria-expanded={isOpen}
            aria-controls="sidebar"
            className="ml-2.5 grid size-10 place-items-center rounded-md hover:bg-side-active"
          >
            <FaXmark className="size-6" aria-hidden />
          </button>
          <a href={paths.home} onClick={isOverlay ? onClose : undefined} className="flex items-center gap-2.5 text-lg font-bold">
            <FaBook className="size-5" aria-hidden />
            Dictionary
          </a>
        </div>

        <nav aria-label="Sections">
          <ul className="flex flex-col gap-1">
            {items.map(({ href, label, icon: Icon, badge }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={isOverlay ? onClose : undefined}
                  aria-current={active === href ? "page" : undefined}
                  className="flex items-center gap-4 border-l-4 border-transparent px-4 py-3.5 text-base hover:bg-side-active aria-[current=page]:border-side-ink aria-[current=page]:bg-side-active aria-[current=page]:font-bold"
                >
                  <Icon className="size-5 shrink-0" aria-hidden />
                  {label}
                  {badge > 0 && <span className="rounded-full bg-[#4b4b5c] px-2.5 py-0.5 text-xs font-bold text-white">{badge}</span>}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}
