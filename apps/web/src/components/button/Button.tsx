import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'

/** Figma: Button — Style (Primary · Ghost · Lime · Ghost on dark) × State (Default · Hover · Focus · Disabled). */
export type ButtonVariant = 'primary' | 'ghost' | 'lime' | 'ghostOnDark'

const styles: Record<ButtonVariant, { base: string; arrow: string }> = {
  primary: { base: 'bg-ink text-white hover:bg-ink2', arrow: 'bg-lime text-ink' },
  ghost: { base: 'bg-transparent text-ink ring-1 ring-inset ring-ink/20 hover:ring-ink/60', arrow: 'bg-ink text-lime' },
  lime: { base: 'bg-lime text-ink hover:bg-[#c8f52e]', arrow: 'bg-ink text-lime' },
  ghostOnDark: {
    base: 'bg-transparent text-white ring-1 ring-inset ring-white/25 hover:ring-white/60',
    arrow: 'bg-white text-ink',
  },
}

type ButtonProps = {
  href: string
  children: ReactNode
  variant?: ButtonVariant
  /** Show the round arrow chip (default true, as in Figma). */
  arrow?: boolean
  className?: string
}

export function Button({ href, children, variant = 'primary', arrow = true, className = '' }: ButtonProps) {
  const s = styles[variant]
  return (
    <Link
      href={href}
      className={`group type-ui inline-flex h-56 items-center gap-12 rounded-pill pr-[10px] pl-24 whitespace-nowrap
        transition-[background-color,box-shadow,transform] duration-[var(--duration-fast)] ease-standard
        active:scale-[0.97] ${s.base} ${arrow ? '' : 'pr-24'} ${className}`}
    >
      <span>{children}</span>
      {arrow && (
        <span
          aria-hidden="true"
          className={`grid size-36 place-items-center rounded-full transition-transform duration-[var(--duration-fast)]
            ease-standard group-hover:translate-x-4 ${s.arrow}`}
        >
          <ArrowRight size={16} strokeWidth={2.25} />
        </span>
      )}
    </Link>
  )
}
