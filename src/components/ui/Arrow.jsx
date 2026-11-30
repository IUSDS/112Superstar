// The design's single arrow glyph, used on every CTA.

export function ArrowIcon() {
  return (
    <svg
      className="arrow"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="M4 12h15M13 5l7 7-7 7" />
    </svg>
  );
}

/** Arrow wrapped in a span, as placed after button and link labels. */
export default function Arrow({ flip = false }) {
  return (
    <span className={flip ? "arrow-flip" : undefined}>
      <ArrowIcon />
    </span>
  );
}
