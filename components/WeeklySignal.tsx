import MoonPhaseIcon from './MoonPhaseIcon'
import CloudGlyph from './CloudGlyph'
import { formatDuration } from '@/lib/getParkData'
import { comfortRating } from '@/lib/astro'
import type { ParkNight } from '@/types/park'

interface Props {
  nights: ParkNight[]
}

// Same ramp used in the Planning Ahead table, so the same temp reads as the
// same color everywhere on the page. Colors come from the color-mode variables.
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

export default function WeeklySignal({ nights }: Props) {
  return (
    <section aria-labelledby="weekly-heading" className="space-y-4">
      <div>
        <h2 id="weekly-heading" className="text-xl font-semibold" style={{ color: 'var(--fg-primary)' }}>
          This Week
        </h2>
        <p className="text-xs mt-1" style={{ color: 'var(--fg-muted)' }}>
          Hourly forecast from{' '}
          <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'underline' }}>
            Open-Meteo
          </a>
          .
        </p>
      </div>
      {nights.map((night) => (
        <article key={night.date} className="card">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3">
              <MoonPhaseIcon
                illumination={night.moon_illumination_pct}
                phaseName={night.moon_phase_name}
              />
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-bold text-lg" style={{ color: 'var(--fg-primary)' }}>
                    {night.label}
                  </h3>
                </div>
                <p className="text-sm mt-0.5" style={{ color: 'var(--fg-secondary)' }}>
                  {night.moon_phase_name} · {night.moon_illumination_pct}% lit
                </p>
              </div>
            </div>
            <div className="text-right text-sm" style={{ color: 'var(--fg-secondary)' }}>
              <div>
                Dark: <strong style={{ color: 'var(--fg-primary)' }}>
                  {night.dark_window_start} – {night.dark_window_end}
                </strong>
              </div>
              <div>{formatDuration(night.dark_window_minutes)}</div>
              <div className="text-xs" style={{ color: 'var(--fg-muted)' }}>
                ☀ {night.sunrise} rise · {night.sunset} set
              </div>
              <div className="text-xs" style={{ color: 'var(--fg-muted)' }}>
                <span style={{ color: 'var(--fg-primary)', fontWeight: 700, fontSize: '0.95rem' }}>☾</span>{' '}
                {night.moonrise ?? 'n/a'} rise · {night.moonset ?? 'n/a'} set
              </div>
              {night.dark_window_temp_low_f !== null && night.dark_window_temp_high_f !== null && (
                <div className="flex items-center justify-end gap-1.5 flex-wrap">
                  <span>
                    {night.dark_window_temp_low_f === night.dark_window_temp_high_f
                      ? `${night.dark_window_temp_high_f}°F`
                      : `${night.dark_window_temp_low_f}–${night.dark_window_temp_high_f}°F`}
                  </span>
                  {(() => {
                    const { rating, label } = comfortRating(night.dark_window_temp_low_f as number)
                    return (
                      <span
                        className="inline-block px-2 py-0.5 rounded text-xs font-semibold"
                        style={{ color: comfortColor[rating], background: 'var(--chip-bg)' }}
                      >
                        {label}
                      </span>
                    )
                  })()}
                </div>
              )}
            </div>
          </div>

          {night.cloud_cover_available && night.cloud_cover_hourly.length > 0 && (
            <div className="mt-4">
              <p className="text-sm mb-2" style={{ color: 'var(--fg-secondary)' }}>
                Cloud cover, PT · ☾ = moon up
              </p>
              <div className="flex gap-1 items-end">
                {night.cloud_cover_hourly.map((h, i) => {
                  const pct = h.pct
                  const color = pct <= 10 ? 'var(--cloud-clear)' : pct <= 30 ? 'var(--cloud-low)' : pct <= 50 ? 'var(--cloud-mid)' : 'var(--cloud-high)'
                  return (
                    <div key={h.hour} className="flex flex-col items-center gap-1 flex-1" title={`${h.hour} PT: ${pct}%${h.moon_up ? ', moon up' : ''}`}>
                      <span
                        aria-label={h.moon_up ? 'Moon up' : undefined}
                        style={{ color: 'var(--fg-primary)', fontSize: '1rem', fontWeight: 700, lineHeight: 1, height: '1rem', textShadow: '0 0 6px var(--glow)' }}
                      >
                        {h.moon_up ? '☾' : ''}
                      </span>
                      <div className="flex items-end w-full h-6">
                        <div
                          style={{ height: `${Math.max(3, Math.round(pct * 0.24))}px`, background: color, borderRadius: 2, width: '100%' }}
                        />
                      </div>
                      <span className="hidden sm:block" style={{ color: 'var(--fg-muted)', fontSize: '0.7rem', lineHeight: 1 }}>
                        {h.hour}
                      </span>
                      <span className="sm:hidden" style={{ color: 'var(--fg-muted)', fontSize: '0.7rem', lineHeight: 1 }}>
                        {i % 2 === 0 ? h.hour.slice(0, 2) : '\u00a0'}
                      </span>
                    </div>
                  )
                })}
              </div>
              {night.weather_verdict && (
                <p className="text-sm mt-2 font-medium flex items-center gap-1.5" style={{ color: 'var(--fg-secondary)' }}>
                  <CloudGlyph cover={night.cloud_cover_avg_pct} />
                  <span>{night.weather_verdict}</span>
                </p>
              )}
            </div>
          )}

          {!night.cloud_cover_available && (
            <p className="mt-3 text-sm" style={{ color: 'var(--fg-muted)' }}>
              ⏳ Weather data unavailable for this window
            </p>
          )}
        </article>
      ))}
      <p className="text-xs" style={{ color: 'var(--fg-muted)' }}>
        Badges use each night's lowest temp.
      </p>
      <p className="text-xs" style={{ color: 'var(--fg-muted)' }}>
        Moon times are within 10 minutes.
      </p>
    </section>
  )
}