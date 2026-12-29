'use client'

import { useEffect, useState } from 'react'

type Mode = 'light' | 'dark' | 'red'

const STORAGE_KEY = 'dsf-theme'
const MODES: { value: Mode; label: string }[] = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'red', label: 'Red' },
]

function isMode(v: unknown): v is Mode {
  return v === 'light' || v === 'dark' || v === 'red'
}

function savedMode(): Mode | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY)
    return isMode(v) ? v : null
  } catch {
    return null
  }
}

function deviceMode(): Mode {
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

/**
 * Three-way color-mode control: Light · Dark · Red.
 * The active mode is read from <html data-theme>, which layout.tsx sets before paint.
 * Picking a mode saves it; if no mode has been saved, the page follows the device setting.
 */
export default function ThemeSwitcher() {
  const [current, setCurrent] = useState<Mode>('dark')

  useEffect(() => {
    const attr = document.documentElement.getAttribute('data-theme')
    setCurrent(isMode(attr) ? attr : 'dark')

    // If the viewer hasn't picked a mode, follow the device when it changes (e.g. at sunset).
    const mq = window.matchMedia('(prefers-color-scheme: light)')
    const onDeviceChange = () => {
      if (savedMode() === null) {
        const m = deviceMode()
        document.documentElement.setAttribute('data-theme', m)
        setCurrent(m)
      }
    }
    mq.addEventListener('change', onDeviceChange)
    return () => mq.removeEventListener('change', onDeviceChange)
  }, [])

  function pick(m: Mode) {
    document.documentElement.setAttribute('data-theme', m)
    try {
      localStorage.setItem(STORAGE_KEY, m)
    } catch {
      // Storage blocked (e.g. private mode): the choice still applies for this visit.
    }
    setCurrent(m)
  }

  return (
    <div
      role="radiogroup"
      aria-label="Color mode"
      className="inline-flex rounded-lg p-0.5"
      style={{ border: '1px solid var(--border)', background: 'var(--bg-card)' }}
    >
      {MODES.map((m) => {
        const active = current === m.value
        return (
          <button
            key={m.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => pick(m.value)}
            className="rounded-md px-1.5 sm:px-2.5 py-1 text-xs font-semibold"
            style={{
              background: active ? 'var(--accent-link)' : 'transparent',
              color: active ? 'var(--bg-base)' : 'var(--fg-secondary)',
            }}
          >
            {m.label}
          </button>
        )
      })}
    </div>
  )
}
