import Link from 'next/link'
import type { ReactNode } from 'react'

/**
 * Figma: "Text link" — label + ↗ with a 1px underline rule.
 * light = ink on light sections · dark = paper label, lime arrow · plain = inline "Label ↗" link (no padding).
 */
type TextLinkProps = {
  href: string
  children: ReactNode
  tone?: 'light' | 'dark' | 'plainLight' | 'plainDark'
  className?: string
}

const tones = {
  light: { base: 'border-b border-ink py-[6px] text-ink hover:border-ink/40', arrow: 'text-ink' },
  dark: { base: 'border-b border-paper px-12 py-[6px] text-paper hover:border-lime', arrow: 'text-lime' },
  plainLight: { base: 'text-ink underline decoration-1 underline-offset-4 hover:decoration-ink/40', arrow: '' },
  plainDark: { base: 'text-white underline decoration-1 underline-offset-4 hover:decoration-lime', arrow: '' },
} as const

export function TextLink({ href, children, tone = 'light', className = '' }: TextLinkProps) {
  const t = tones[tone]
  return (
    <Link
      href={href}
      className={`group type-ui inline-flex items-center gap-8 transition-colors duration-[var(--duration-fast)] ease-standard ${t.base} ${className}`}
    >
      <span>{children}</span>
      <span
        aria-hidden="true"
        className={`transition-transform duration-[var(--duration-fast)] ease-standard group-hover:translate-x-[2px] group-hover:-translate-y-[2px] ${t.arrow}`}
      >
        ↗
      </span>
    </Link>
  )
}
