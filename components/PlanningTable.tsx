import type { PlanningWindow } from '@/types/park'

interface Props {
  windows: PlanningWindow[]
}

// Cool-to-hot ramp matching the Southwest US comfort scale, centered on
// "Comfortable" as the green midpoint rather than treating heat as universally bad.
const comfortColor: Record<string, string> = {
  icy: 'var(--comfort-icy)',
  very_cold: 'var(--comfort-very_cold)',
  cold: 'var(--comfort-cold)',
  comfortable: 'var(--comfort-comfortable)',
  warm: 'var(--comfort-warm)',
  hot: 'var(--comfort-hot)',
  very_hot: 'var(--comfort-very_hot)',
  way_too_hot: 'var(--comfort-way_too_hot)',
}

const trendLabel: Record<string, string> = {
  up: '↑',
  down: '↓',
  flat: '–',
}

export default function PlanningTable({ windows }: Props) {
  return (
    <section aria-labelledby="planning-heading">
      <h2 id="planning-heading" className="text-xl font-semibold mb-2" style={{ color: 'var(--fg-primary)' }}>
        Planning Ahead — Next 12 Dark Windows
      </h2>
      <p className="text-sm mb-4" style={{ color: 'var(--fg-muted)' }}>
        Plan around temperatures you can handle. Check This Week's forecast within 72 hours of your trip, since
        it's far more accurate than long-range averages. Each window covers the dark nights around a new moon.
      </p>
      <div className="overflow-x-auto rounded-xl" style={{ border: '1px solid var(--border)' }}>
        <table className="w-full text-sm" style={{ borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: 'var(--bg-card)', borderBottom: '1px solid var(--border)' }}>
              <th className="text-left px-4 py-3 font-medium" style={{ color: 'var(--fg-secondary)' }}>Window</th>
              <th className="text-left px-4 py-3 font-medium hidden sm:table-cell" style={{ color: 'var(--fg-secondary)' }}>New Moon</th>
              <th className="text-right px-4 py-3 font-medium" style={{ color: 'var(--fg-secondary)' }}>Avg Hi / Lo °F</th>
              <th className="text-center px-4 py-4 font-medium hidden md:table-cell" style={{ color: 'var(--fg-secondary)', lineHeight: 1.3 }}>Monthly<br />12-yr Trend</th>
              <th className="text-center px-4 py-3 font-medium" style={{ color: 'var(--fg-secondary)' }}>Daytime High Temp</th>
            </tr>
          </thead>
          <tbody>
            {windows.map((w, i) => (
              <tr
                key={w.new_moon_date}
                style={{
                  background: i % 2 === 0 ? 'var(--bg-base)' : 'var(--bg-card)',
                  borderBottom: '1px solid var(--border)',
                }}
              >
                <td className="px-4 py-3 font-mono text-sm" style={{ color: 'var(--fg-primary)' }}>
                  {w.window_start.slice(5)} – {w.window_end.slice(5)}
                </td>
                <td className="px-4 py-3 hidden sm:table-cell" style={{ color: 'var(--fg-secondary)' }}>
                  {w.new_moon_date}
                </td>
                <td className="px-4 py-3 text-right font-medium" style={{ color: 'var(--fg-primary)' }}>
                  {w.temp_high_f}° / {w.temp_low_f}°
                </td>
                <td className="px-4 py-3 text-center hidden md:table-cell" style={{ color: 'var(--fg-muted)' }}>
                  {trendLabel[w.temp_trend]}
                </td>
                <td className="px-4 py-3 text-center">
                  <span
                    className="inline-block px-2 py-0.5 rounded text-xs font-semibold"
                    style={{
                      color: comfortColor[w.comfort_rating],
                      background: 'var(--chip-bg)',
                    }}
                  >
                    {w.comfort_label}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-sm mt-2 hidden md:block" style={{ color: 'var(--fg-muted)' }}>
        Monthly trend: ↑ ↓ = more than 3°F change over 12 yrs · – = within 3°F
      </p>
      <p className="text-sm mt-1" style={{ color: 'var(--fg-muted)' }}>
        Daytime high temp: Icy &lt;32° · V. Cold 32–49° · Cold 50–60° · Comfortable 61–72° · Warm 73–78° · Hot
        79–99° · V Hot 100–112° · Way Too Hot ≥113°
      </p>
      <p className="text-xs mt-2" style={{ color: 'var(--fg-muted)' }}>
        Averages from{' '}
        <a
          href="https://www.ncei.noaa.gov/products/land-based-station/us-climate-normals"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: 'inherit', textDecoration: 'underline' }}
        >
          NOAA 30-year normals
        </a>
        .
      </p>
    </section>
  )
}
