import { getAllParkSlugs, getParkData } from '@/lib/getParkData'
import ParkCard from '@/components/ParkCard'
import FeedbackForm from '@/components/FeedbackForm'
import JumpNav from '@/components/JumpNav'

// Data is computed live (moon/twilight math + an Open-Meteo weather call) on
// each request, cached for an hour so visitors aren't all triggering a fresh
// computation — see lib/getParkData.ts.
export const revalidate = 3600

export default async function HomePage() {
  const slugs = getAllParkSlugs()
  const parks = (await Promise.all(slugs.map((s) => getParkData(s)))).filter(Boolean)

  return (
    <>
      {/* Hero — star-field photo layer via .hero CSS class.
          On desktop it sits inside the same centered column as the content below. */}
      <div id="top" className="md:max-w-5xl md:mx-auto md:px-4 md:pt-6">
      <section className="hero" aria-label="Hero">
        <div className="max-w-5xl mx-auto px-4 md:px-12 w-full">
          <p
            className="text-xs font-semibold tracking-widest uppercase mb-3"
            style={{ color: 'var(--eyebrow)' }}
          >
            Dark-Sky Windows
          </p>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4" style={{ color: 'var(--fg-primary)' }}>
            <span className="hero-accent" style={{ color: 'var(--accent-100)' }}>Dark sky</span>{' '}
            finder
          </h1>
          <p className="text-lg mb-6 max-w-lg" style={{ color: 'var(--fg-secondary)' }}>
            Live moon phase, rise/set, and weather windows hourly.
          </p>
          <a
            href="#parks"
            className="inline-block rounded-lg px-6 py-3 font-semibold text-sm"
            style={{ background: 'var(--accent-link)', color: 'var(--bg-base)' }}
          >
            See this week's windows ↓
          </a>
        </div>
      </section>
      </div>

      {/* Park list */}
      <div className="max-w-5xl mx-auto px-4 py-12">
        <section id="parks" aria-labelledby="parks-heading">
          <h2 id="parks-heading" className="text-2xl font-bold mb-6" style={{ color: 'var(--fg-primary)' }}>
            Parks
          </h2>
          {parks.length === 0 ? (
            <p style={{ color: 'var(--fg-secondary)' }}>No park data available yet.</p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {parks.map((park) => (
                <ParkCard key={park!.park.slug} park={park!} />
              ))}
            </div>
          )}
        </section>

        {/* Suggest CTA */}
        <div id="suggest" className="mt-16 max-w-lg">
          <FeedbackForm />
        </div>
      </div>

      <JumpNav
        items={[
          { label: 'Top', id: 'top' },
          { label: 'Parks', id: 'parks' },
          { label: 'Suggestions', id: 'suggest' },
        ]}
      />
    </>
  )
}
