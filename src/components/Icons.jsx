/*
 * Icons — the header, search and result icons, from react-icons.
 */

import {
  FaArrowUpRightFromSquare,
  FaBook,
  FaChevronDown,
  FaHeart,
  FaMagnifyingGlass,
  FaPlay,
  FaRegHeart,
  FaRegMoon,
} from "react-icons/fa6";

export const LogoIcon = () => <FaBook className="size-6" aria-hidden />;

export const ChevronIcon = ({ className }) => <FaChevronDown className={`size-3 ${className}`} aria-hidden />;

export const MoonIcon = () => <FaRegMoon className="size-[18px]" aria-hidden />;

export const SearchIcon = () => <FaMagnifyingGlass className="size-4" aria-hidden />;

export const PlayIcon = () => <FaPlay className="ml-[8%] size-[32%]" aria-hidden />;

export const HeartIcon = ({ filled }) => {
  const Heart = filled ? FaHeart : FaRegHeart;
  return <Heart className="size-5" aria-hidden />;
};

export const ExternalIcon = () => <FaArrowUpRightFromSquare className="size-3 shrink-0 text-icon" aria-hidden />;
