import type { ReactNode } from 'react'

import { revealDelay } from '@/components/motion/reveal'

type CaseBandProps = {
  id: string
  eyebrow: string
  /** Line under the eyebrow (Dedicated teams) — omitted on Solution detail. */
  client?: string
  metrics: { value: string; label: string }[]
  /** Paragraph under the metrics. */
  note: string
  noteTone?: 'ink' | 'muted'
  /** Right column — the quote card. */
  children: ReactNode
  tone?: 'white' | 'paper'
}

/**
 * Figma: proof band with big numbers left and a quote card right — Dedicated teams "Case — 5-person product pod
 * (NDA)" (71:10353) and Solution detail "Result — Helix Health" (70:9655). Metrics are 72 px.
 */
export function CaseBand({ id, eyebrow, client, metrics, note, noteTone = 'ink', children, tone = 'white' }: CaseBandProps) {
  return (
    <section aria-labelledby={id} className={`${tone === 'white' ? 'bg-white' : 'bg-paper'} text-ink`}>
      <div className="container-site grid grid-cols-[minmax(0,1fr)] items-center gap-40 py-96 lg:grid-cols-[minmax(0,560px)_minmax(320px,1fr)] lg:gap-64 lg:py-[112px]">
        <div data-reveal className="flex flex-col gap-20">
          <div className="flex flex-col gap-8">
            <h2 id={id} className="type-label text-ember-text">
              {eyebrow}
            </h2>
            {client && <p className="type-ui text-muted">{client}</p>}
          </div>
          <dl className="flex flex-wrap gap-x-40 gap-y-16">
            {metrics.map((m) => (
              <div key={m.label} className="flex flex-col-reverse gap-4">
                <dt className="type-body-s text-muted">{m.label}</dt>
                <dd className="type-mobile-display lg:type-h1 m-0">{m.value}</dd>
              </div>
            ))}
          </dl>
          <p className={noteTone === 'ink' ? 'type-body' : 'type-body-s text-muted'}>{note}</p>
        </div>
        <div data-reveal style={revealDelay(1)}>
          {children}
        </div>
      </div>
    </section>
  )
}
