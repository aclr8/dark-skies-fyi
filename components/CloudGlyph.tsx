interface Props {
  // Dark-window average cloud cover, 0–100. Null when weather is unavailable.
  cover: number | null
}

// The cloud character used on park cards and the This Week card. It is drawn
// in the current text color (set per theme as --cloud-glyph in globals.css), so
// it matches the palest red in Red mode and stays readable in Light and Dark.
// It is always shown. It bounces only at 100% cover. Motion is turned off for
// users who ask for reduced motion (see the .cloud-glyph rules in globals.css).
export default function CloudGlyph({ cover }: Props) {
  const overcast = cover !== null && cover >= 100
  return (
    <span
      aria-hidden="true"
      className={overcast ? 'cloud-glyph cloud-glyph--bounce' : 'cloud-glyph'}
    >
      <svg
        viewBox="0 0 24 24"
        width="1.15em"
        height="1.15em"
        fill="currentColor"
        focusable="false"
        style={{ display: 'block' }}
      >
        <path d="M19.35 10.04A7 7 0 0 0 5.99 8.5 5.5 5.5 0 0 0 6.5 19H19a4 4 0 0 0 .35-9.96z" />
      </svg>
    </span>
  )
}
