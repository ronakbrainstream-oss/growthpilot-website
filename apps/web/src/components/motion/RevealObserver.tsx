'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

/**
 * Motion spec: "section reveal once" — fade up 16px, 400 ms, ease/enter, 60 ms stagger.
 * Elements opt in with `data-reveal`; CSS in styles.css hides them only once JS has marked <html> ready,
 * so without JavaScript (and for search engines) everything is visible in its final state.
 */
export function RevealObserver() {
  const pathname = usePathname()

  useEffect(() => {
    const items = [...document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-revealed])')]
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => (el.dataset.revealed = ''))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          ;(entry.target as HTMLElement).dataset.revealed = ''
          io.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    )
    items.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [pathname])

  return null
}
