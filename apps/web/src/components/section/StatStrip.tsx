import { revealDelay } from '@/components/motion/reveal'

/**
 * Figma: 4-up stat strip on dark heroes — Dedicated teams "Commitments strip" (lime values) and Work "Proof strip"
 * (white values). White rule on top, 1px dividers between columns, value 60 px over a muted label.
 */
export function StatStrip({
  items,
  tone = 'lime',
  label,
}: {
  items: { value: string; label: string }[]
  tone?: 'lime' | 'white'
  label: string
}) {
  return (
    <dl aria-label={label} className="grid grid-cols-2 gap-y-32 border-t border-white pt-[28px] lg:grid-cols-4 lg:gap-y-0">
      {items.map((s, i) => (
        <div
          key={s.label}
          data-reveal
          style={revealDelay(i)}
          className={`flex flex-col-reverse gap-[6px] pr-24 ${i > 0 ? 'lg:border-l lg:border-white lg:pl-24' : ''}`}
        >
          <dt className="type-body-s text-paper-muted">{s.label}</dt>
          <dd className={`type-mobile-h2 lg:type-h2 m-0 ${tone === 'lime' ? 'text-lime' : 'text-white'}`}>{s.value}</dd>
        </div>
      ))}
    </dl>
  )
}
