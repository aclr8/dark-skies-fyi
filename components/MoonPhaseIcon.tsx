interface Props {
  illumination: number   // percent lit, 0–100
  phaseName: string
  size?: number          // rendered width and height in px
}

/**
 * Draws the moon as an SVG so it takes the page's text color, matching the ☾
 * glyphs used elsewhere on the page. Replaces the Unicode moon emoji, which
 * the browser always draws in its own yellow.
 *
 * Geometry: the lit region is bounded by the limb (the outer edge, a half circle)
 * and the terminator (the day/night line, a half ellipse).
 *   - Waxing: lit side is the right; waning: lit side is the left.
 *   - Terminator half-width = R * |1 - 2k|, where k = illumination fraction.
 *   - Below 50% lit (crescent) the terminator bulges toward the lit side;
 *     above 50% (gibbous) it bulges toward the dark side.
 */
const R = 48          // radius of the moon disc inside the 100×100 viewBox
const CX = 50
const CY = 50

export default function MoonPhaseIcon({ illumination, phaseName, size = 40 }: Props) {
  const k = Math.min(100, Math.max(0, illumination)) / 100
  const name = phaseName.toLowerCase()
  const isWaning = name.includes('waning') || name.includes('last quarter')

  const top = `${CX} ${CY - R}`
  const bottom = `${CX} ${CY + R}`
  const rx = R * Math.abs(1 - 2 * k)

  // Arc sweep flags (SVG: 1 = clockwise on screen, 0 = counterclockwise).
  const limbSweep = isWaning ? 0 : 1
  const terminatorSweep = isWaning ? (k < 0.5 ? 1 : 0) : (k < 0.5 ? 0 : 1)

  const litPath =
    k > 0.005 && k < 0.995
      ? `M ${top} A ${R} ${R} 0 0 ${limbSweep} ${bottom} A ${rx} ${R} 0 0 ${terminatorSweep} ${top} Z`
      : null

  const fullyLit = k >= 0.995

  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={`${phaseName} — ${Math.round(illumination)}% lit`}
      style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0 }}
    >
      {/* Dark side: a faint disc with a thin rim so the full moon shape reads */}
      <circle cx={CX} cy={CY} r={R} fill="var(--moon-dark)" stroke="var(--moon-rim)" strokeWidth={2.5} />
      {/* Lit side: pale in dark and light modes, text color in red mode */}
      {fullyLit && <circle cx={CX} cy={CY} r={R} fill="var(--moon-lit)" />}
      {litPath && <path d={litPath} fill="var(--moon-lit)" />}
    </svg>
  )
}
