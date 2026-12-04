'use client'

import { useEffect, useState } from 'react'

/**
 * Figma: "TOC (sticky)" — generated from the H2s (dev note 04); the section in view gets the ember bar.
 */
export function ArticleToc({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id)

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter((el): el is HTMLElement => el !== null)
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-120px 0px -60% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [items])

  return (
    <nav aria-labelledby="toc-title" className="flex flex-col gap-16 lg:sticky lg:top-[120px]">
      <h2 id="toc-title" className="type-label text-muted">
        On this page
      </h2>
      <ol className="flex flex-col border-l border-ink/20">
        {items.map((i) => (
          <li key={i.id}>
            <a
              href={`#${i.id}`}
              aria-current={active === i.id ? 'location' : undefined}
              className={`type-body-s -ml-px block border-l-2 py-8 pl-16 transition-colors duration-[var(--duration-fast)] ${
                active === i.id ? 'border-ember font-medium text-ink' : 'border-transparent text-muted hover:text-ink'
              }`}
            >
              {i.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
