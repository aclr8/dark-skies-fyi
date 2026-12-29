import type { Metadata } from 'next'
import './globals.css'
import ThemeSwitcher from '@/components/ThemeSwitcher'

export const metadata: Metadata = {
  title: 'dark-skies.fyi — Desert Park Dark-Sky Windows',
  description: 'Weekly dark-sky viewing windows for desert state and national parks, starting with Anza-Borrego.',
}

// Runs before the page is painted, so the right color mode is in place from the
// first frame. Uses the viewer's saved choice if there is one, otherwise their device setting.
const themeScript = `(function(){try{var s=localStorage.getItem('dsf-theme');var v=(s==='light'||s==='dark'||s==='red')?s:(window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');document.documentElement.setAttribute('data-theme',v);}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a href="#main" className="skip-nav">Skip to main content</a>

        <header style={{ borderBottom: '1px solid var(--border)', background: 'var(--bg-base)', position: 'sticky', top: 0, zIndex: 50 }}>
          <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
            <a href="/" style={{ color: 'var(--fg-primary)', textDecoration: 'none' }}>
              <span className="font-bold text-sm sm:text-lg tracking-tight inline-flex items-center gap-2 whitespace-nowrap">
                <span aria-hidden="true" style={{ color: 'var(--fg-primary)', fontSize: '1.25rem', lineHeight: 1 }}>☾</span>
                dark-skies.fyi
              </span>
            </a>
            <nav aria-label="Site navigation" className="flex items-center gap-1.5 sm:gap-3">
              <ThemeSwitcher />
              <a
                href="/#suggest"
                className="inline-block rounded-lg px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap"
                style={{ background: 'var(--accent-link)', color: 'var(--bg-base)', textDecoration: 'none' }}
              >
                Suggestions
              </a>
            </nav>
          </div>
        </header>

        <main id="main">
          {children}
        </main>

        <footer style={{ borderTop: '1px solid var(--border)', marginTop: '4rem' }}>
          <div className="max-w-5xl mx-auto px-4 pt-6 pb-28 md:py-6 text-sm" style={{ color: 'var(--fg-muted)' }}>
            <p>
              Data: <a href="https://open-meteo.com" style={{ color: 'var(--accent-link)' }}>Open-Meteo</a> ·{' '}
              <a href="mailto:contact@dark-skies.fyi" style={{ color: 'var(--accent-link)' }}>contact@dark-skies.fyi</a> ·{' '}
              <a
                href="https://www.linkedin.com/in/al-dean/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--accent-link)' }}
              >
                LinkedIn
              </a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  )
}
