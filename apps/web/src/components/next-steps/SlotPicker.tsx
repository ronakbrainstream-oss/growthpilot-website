'use client'

import { MessageCircle } from 'lucide-react'
import { useState, useSyncExternalStore } from 'react'

import { Button } from '@/components/button/Button'
import { thankYou, whatsapp } from '@/content/next-steps'

const noop = () => () => {}

/** The next three working days (Mon–Fri) from today, in the visitor's own time zone. */
function nextWorkdays(): string {
  const out: string[] = []
  const d = new Date()
  while (out.length < 3) {
    d.setDate(d.getDate() + 1)
    // Date only (no time), so the snapshot stays identical between renders.
    if (d.getDay() !== 0 && d.getDay() !== 6) out.push(`${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`)
  }
  return out.join('|')
}

const fmt = (ymd: string) => {
  const [y, m, d] = ymd.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })
}

/**
 * Figma: "Skip the wait — Pick a 15-min slot now" — three days × six times, one primary button that names the choice.
 * Days are computed in the browser (the server renders no day tabs). LAUNCH CHECK: slots are illustrative until the
 * booking tool is connected; the button opens the booking section on /contact.
 */
export function SlotPicker() {
  const days = useSyncExternalStore(noop, nextWorkdays, () => '').split('|').filter(Boolean)
  const [day, setDay] = useState(0)
  const [time, setTime] = useState(2)
  const b = thankYou.book
  const label = days[day] ? `Book ${fmt(days[day])} · ${b.times[time]}` : 'Book a 15-min call'
  return (
    <div className="flex flex-col gap-20 rounded-md bg-white p-32 text-ink">
      <p className="type-label text-ember-text">{b.eyebrow}</p>
      <h2 className="type-h3">{b.title}</h2>
      <p className="type-body text-muted">{b.text}</p>
      {days.length > 0 && (
        <>
          <div role="radiogroup" aria-label="Day" className="grid grid-cols-3 gap-8">
            {days.map((d, i) => (
              <button
                key={d}
                type="button"
                role="radio"
                aria-checked={day === i}
                onClick={() => setDay(i)}
                className={`type-ui rounded-sm border px-12 py-12 ${day === i ? 'border-ink bg-ink text-white' : 'border-ink/30 hover:border-ink'}`}
              >
                {fmt(d)}
              </button>
            ))}
          </div>
          <div role="radiogroup" aria-label="Time" className="grid grid-cols-3 gap-8">
            {b.times.map((t, i) => (
              <button
                key={t}
                type="button"
                role="radio"
                aria-checked={time === i}
                onClick={() => setTime(i)}
                className={`type-ui rounded-sm border px-12 py-[10px] ${time === i ? 'border-ink bg-lime' : 'border-ink/30 hover:border-ink'}`}
              >
                {t}
              </button>
            ))}
          </div>
        </>
      )}
      <Button href="/contact#book">{label}</Button>
      <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="type-body-s flex items-center gap-8 text-muted hover:text-ink">
        <MessageCircle aria-hidden="true" size={18} strokeWidth={2} />
        {b.whatsapp}
        <span className="sr-only">(opens WhatsApp)</span>
      </a>
    </div>
  )
}
