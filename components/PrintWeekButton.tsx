'use client'

/**
 * "Save as PDF" for the This Week section. Opens the browser's print dialog,
 * which can save the page as a PDF file or on a phone. The print styles in
 * globals.css keep only the This Week section on the printed page.
 */
export default function PrintWeekButton() {
  return (
    <div className="print-hide mt-4 flex flex-col items-start gap-2">
      <button
        type="button"
        onClick={() => window.print()}
        className="rounded-lg px-5 py-2.5 text-sm font-semibold"
        style={{ background: 'var(--accent-link)', color: 'var(--bg-base)' }}
      >
        Save as PDF
      </button>
      <p className="text-sm" style={{ color: 'var(--fg-muted)' }}>
        Heading out of range? Save this week to read offline.
      </p>
    </div>
  )
}
