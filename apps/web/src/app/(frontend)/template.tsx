'use client'

import { usePathname } from 'next/navigation'
import { useEffect, type ReactNode } from 'react'

/** True only until the first page has mounted; the first load keeps its own hero fade and nothing else moves. */
let firstLoad = true

/**
 * Page transition: every navigation fades the new page up softly (400 ms, ease/enter) instead of swapping it in at
 * once. Keyed by path, because Next re-mounts a template only when the top-level segment changes
 * (/services → /services/automate would otherwise not animate). Skipped on the first load (keeps LCP fast) and for
 * prefers-reduced-motion (styles.css).
 */
export default function Template({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const animate = !firstLoad
  useEffect(() => {
    firstLoad = false
  }, [])
  return (
    <div key={pathname} className={animate ? 'page-enter' : undefined}>
      {children}
    </div>
  )
}
