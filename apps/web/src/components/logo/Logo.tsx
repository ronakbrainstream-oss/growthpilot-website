import Link from 'next/link'

type LogoProps = {
  /** onDark = lime mark + paper text (dark header). onLight = ink mark + ink text (footer, light header). */
  tone?: 'onDark' | 'onLight'
  href?: string
  className?: string
}

/** Figma: Logo (Tone=Light / Tone=Dark) — 36px mark + Bricolage wordmark, ".ai" in Instrument Serif italic. */
export function Logo({ tone = 'onDark', href = '/', className = '' }: LogoProps) {
  const dark = tone === 'onDark'
  return (
    <Link
      href={href}
      aria-label="growthpilot.ai — home"
      className={`inline-flex items-center gap-[7px] rounded-sm lg:gap-[10px] ${className}`}
    >
      {/* Mobile (Figma Header — Mobile): 27px mark, 18px wordmark · Desktop: 36px mark, 24px wordmark */}
      <span
        aria-hidden="true"
        className={`grid size-[27px] place-items-center rounded-[8px] lg:size-36 lg:rounded-[10px] ${dark ? 'bg-lime' : 'bg-ink'}`}
      >
        <span className={`size-[9px] rounded-full lg:size-12 ${dark ? 'bg-ink' : 'bg-lime'}`} />
      </span>
      <span aria-hidden="true" className="flex items-baseline leading-none">
        <span
          className={`font-display text-[18px] font-semibold tracking-[-0.02em] lg:text-[24px] ${dark ? 'text-paper' : 'text-ink'}`}
        >
          growthpilot
        </span>
        <span className={`font-serif text-[18px] italic lg:text-[24px] ${dark ? 'text-lime' : 'text-ink'}`}>.ai</span>
      </span>
    </Link>
  )
}
