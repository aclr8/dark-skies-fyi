interface Item {
  label: string
  id: string   // id of the section to jump to
}

/**
 * Small fixed stack of jump links in the bottom-right corner, the same on every
 * page and screen width. Plain anchor links, so no client JavaScript is needed.
 * Target sections get a scroll offset in globals.css so they land below the header.
 */
export default function JumpNav({ items }: { items: Item[] }) {
  return (
    <nav aria-label="Jump to section" className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2">
      {items.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          className="rounded-full px-3 py-1.5 text-xs font-semibold shadow-sm"
          style={{
            background: 'var(--bg-card)',
            color: 'var(--fg-secondary)',
            border: '1px solid var(--border)',
            textDecoration: 'none',
          }}
        >
          {item.label}
        </a>
      ))}
    </nav>
  )
}
