import type { ReactNode } from 'react'

/** Figma: "Chip" (Tone=Dark) — mono caps label in a 1px pill. Static tag, not interactive. */
export function Chip({ children, tone = 'dark' }: { children: ReactNode; tone?: 'dark' | 'light' }) {
  return (
    <span
      className={`type-label inline-flex items-center rounded-pill border px-[14px] py-[7px]
        ${tone === 'dark' ? 'border-paper text-paper' : 'border-ink text-ink'}`}
    >
      {children}
    </span>
  )
}
