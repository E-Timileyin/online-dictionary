/*
 * Panel — the app's shared surface: a navy card with a striped drop shadow.
 * Theme colours inside it are set by the .panel class.
 */

export const STRIPES = {
  green: "#8fb83a",
  blue: "#4f8fd6",
  yellow: "#e0b32c",
  pink: "#d6577a",
};

/** Striped card used across the app. */
export default function Panel({ as: Tag = "section", stripe = STRIPES.yellow, className = "", children, ...props }) {
  return (
    <Tag className="relative" {...props}>
      <span
        aria-hidden="true"
        className="absolute inset-0 -translate-x-2.5 translate-y-2.5 rounded-2xl"
        style={{ background: `repeating-linear-gradient(45deg, ${stripe} 0 1.5px, transparent 1.5px 4px)` }}
      />
      <div className={`panel relative h-full rounded-2xl ${className}`}>{children}</div>
    </Tag>
  );
}
