import type { ReactNode } from 'react'

import { Eyebrow, type EyebrowTone } from './Eyebrow'

type SectionHeadProps = {
  id: string
  eyebrow: string
  eyebrowTone?: EyebrowTone
  title: string
  /** Short paragraph under the title (left column). */
  intro?: string
  /** Right column: a description paragraph or a link, aligned to the bottom (Figma: SPACE_BETWEEN, max 440px). */
  aside?: ReactNode
  dark?: boolean
  /** Title column width — 720 (Work, Why us, Ways) or 820 (System). */
  titleWidth?: 720 | 820
}

/** Figma: "Section header" — eyebrow + H2 (60) left, description or link right. The H2 carries `id` for aria-labelledby. */
export function SectionHead({
  id,
  eyebrow,
  eyebrowTone,
  title,
  intro,
  aside,
  dark = false,
  titleWidth = 720,
}: SectionHeadProps) {
  return (
    <div
      data-reveal
      className="flex flex-col gap-24 lg:flex-row lg:items-end lg:justify-between lg:gap-48"
    >
      <div
        className={`flex flex-col gap-16 ${titleWidth === 820 ? 'lg:max-w-[820px]' : 'lg:max-w-[760px]'}`}
      >
        <Eyebrow tone={eyebrowTone ?? (dark ? 'lime' : 'muted')}>{eyebrow}</Eyebrow>
        <h2 id={id} className={`type-mobile-h2 lg:type-h2 ${dark ? 'text-white' : 'text-ink'}`}>
          {title}
        </h2>
        {intro && (
          <p className={`type-body max-w-[720px] ${dark ? 'text-paper-muted' : 'text-muted'}`}>
            {intro}
          </p>
        )}
      </div>
      {aside && <div className="shrink-0 lg:max-w-[440px]">{aside}</div>}
    </div>
  )
}
