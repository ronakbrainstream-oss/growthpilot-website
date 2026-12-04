import type { ReactNode } from 'react'

/** Figma: section eyebrow — Geist Mono 14 caps. Ember on paper, muted on white, lime on dark. */
export type EyebrowTone = 'ember' | 'muted' | 'lime' | 'paperMuted'

const tones: Record<EyebrowTone, string> = {
  ember: 'text-ember-text',
  muted: 'text-muted',
  lime: 'text-lime',
  paperMuted: 'text-paper-muted',
}

export function Eyebrow({
  children,
  tone = 'muted',
  className = '',
}: {
  children: ReactNode
  tone?: EyebrowTone
  className?: string
}) {
  return <p className={`type-label ${tones[tone]} ${className}`}>{children}</p>
}
