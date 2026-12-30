import Link from 'next/link'
import type { ParkData } from '@/types/park'
import CloudGlyph from './CloudGlyph'

interface Props {
  park: ParkData
}

export default function ParkCard({ park }: Props) {
  const thisNight = park.this_week.nights[0]
  const slug = park.park.slug

  // The whole card is one link. It carries a strong accent border and a solid
  // bottom strip in the same color as the page's buttons, so it reads as a button.
  return (
    <Link
      href={`/parks/${slug}`}
      className="card flex flex-col no-underline hover:no-underline overflow-hidden"
      style={{ textDecoration: 'none', padding: 0, border: '2px solid var(--accent-link)' }}
    >
      <div className="p-6 flex-1">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-lg leading-tight" style={{ color: 'var(--fg-primary)' }}>
            {park.park.name}
          </h3>
        </div>

        {thisNight && (
          <div className="space-y-1 text-sm" style={{ color: 'var(--fg-secondary)' }}>
            <div>
              <span aria-hidden="true" style={{ color: 'var(--fg-primary)', fontWeight: 700 }}>☾</span>{' '}
              {thisNight.moon_phase_name} · {thisNight.moon_illumination_pct}% lit
            </div>
            <div>
              Dark: {thisNight.dark_window_start} – {thisNight.dark_window_end}
            </div>
            {thisNight.weather_verdict && (
              <div>
                <CloudGlyph cover={thisNight.cloud_cover_avg_pct} /> {thisNight.weather_verdict}
              </div>
            )}
          </div>
        )}
      </div>

      <div
        className="flex items-center justify-center text-sm font-semibold"
        style={{ height: '44px', background: 'var(--accent-link)', color: 'var(--bg-base)' }}
      >
        Details
      </div>
    </Link>
  )
}
