/*
 * Header — logo, font picker and dark mode switch.
 */

import { FaBars, FaXmark } from "react-icons/fa6";
import { ChevronIcon, LogoIcon, MoonIcon } from "./Icons";

/** Menu button, logo and reading preferences. */
export default function Header({ font, onFontChange, isDark, onToggleTheme, onHome, isMenuOpen, onToggleMenu, menuRef, hideMenuButton }) {
  return (
    <div className="sticky top-0 z-20 border-b border-divider bg-bg">
    <header className="mx-auto flex h-16 w-full max-w-[calc(960px+var(--page-x)*2)] items-center justify-between px-(--page-x)">
      <div className={`flex items-center gap-2 sm:gap-4 ${hideMenuButton ? "invisible" : ""}`}>
        <button
          ref={menuRef}
          type="button"
          onClick={onToggleMenu}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="sidebar"
          className="-ml-2.5 grid size-10 place-items-center rounded-md text-heading hover:text-accent"
        >
          {isMenuOpen ? <FaXmark className="size-6" aria-hidden /> : <FaBars className="size-5" aria-hidden />}
        </button>
        <button type="button" onClick={onHome} aria-label="Home" className="text-icon hover:text-accent">
          <LogoIcon />
        </button>
      </div>


      <div className="flex items-center">
        <div className="relative flex items-center">
          <label className="sr-only" htmlFor="font-select">
            Choose font
          </label>
          <select
            id="font-select"
            value={font}
            onChange={(event) => onFontChange(event.target.value)}
            className="appearance-none bg-transparent py-1.5 pr-6 pl-1 text-right text-[13px] text-heading [&>option]:bg-bg [&>option]:text-left"
          >
            <option value="sans">Sans Serif</option>
            <option value="serif">Serif</option>
            <option value="mono">Monospace</option>
          </select>
          <ChevronIcon className="pointer-events-none absolute right-0 text-accent" />
        </div>

        <span className="mx-(--sep-x) h-(--header-h) w-px bg-divider" aria-hidden="true" />

        <button
          type="button"
          role="switch"
          aria-checked={isDark}
          aria-label="Dark mode"
          onClick={onToggleTheme}
          className="group flex items-center gap-[13px] py-1 text-icon transition-colors aria-checked:text-accent max-[360px]:gap-2.5"
        >
          <span className="relative h-3.5 w-7 rounded-full bg-track transition-colors group-hover:bg-accent">
            <span className="absolute top-[3px] left-[3px] size-2 rounded-full bg-white transition-transform group-aria-checked:translate-x-3.5 group-aria-checked:bg-on-accent" />
          </span>
          <MoonIcon />
        </button>
      </div>
    </header>
    </div>
  );
}
