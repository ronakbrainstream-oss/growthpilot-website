'use client'

import { useSyncExternalStore } from 'react'

import type { Office } from '@/content/contact'

// One shared 1-second ticker for all clocks on the page.
const subscribe = (onTick: () => void) => {
  const id = setInterval(onTick, 1000)
  return () => clearInterval(id)
}
const nowSeconds = () => Math.floor(Date.now() / 1000)
// Server render (and the first client render) show no time, so the HTML never mismatches.
const serverSeconds = () => 0

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

function localParts(seconds: number, timeZone: string) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date(seconds * 1000))
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? ''
  return { day: WEEKDAYS.indexOf(get('weekday')), h: Number(get('hour')), m: Number(get('minute')), s: Number(get('second')) }
}

function status(office: Office, day: number, minutes: number) {
  const open = toMinutes(office.open)
  const close = toMinutes(office.close)
  if (office.days.includes(day) && minutes >= open && minutes < close) return { open: true, text: `Open now · until ${office.close}` }
  // Next opening: later today if before opening on a working day, otherwise the next working day.
  if (office.days.includes(day) && minutes < open) return { open: false, text: `Closed · opens ${office.open}` }
  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7
    if (office.days.includes(d)) {
      return { open: false, text: `Closed · opens ${i === 1 ? '' : `${WEEKDAYS[d]} `}${office.open}` }
    }
  }
  return { open: false, text: 'Closed' }
}

const pad = (n: number) => String(n).padStart(2, '0')

/** Figma: "Local time (live)" — analog clock, digital time, zone and an open/closed status pill. */
export function OfficeClock({ office }: { office: Office }) {
  const seconds = useSyncExternalStore(subscribe, nowSeconds, serverSeconds)
  const ready = seconds > 0
  const t = ready ? localParts(seconds, office.timeZone) : { day: 1, h: 0, m: 0, s: 0 }
  const st = ready ? status(office, t.day, t.h * 60 + t.m) : null

  const hourDeg = (t.h % 12) * 30 + t.m * 0.5
  const minDeg = t.m * 6 + t.s * 0.1
  const secDeg = t.s * 6

  return (
    <div className="flex items-center gap-20 pb-8">
      <svg aria-hidden="true" viewBox="0 0 112 112" className="size-[112px] shrink-0">
        <circle cx="56" cy="56" r="55" className="fill-paper stroke-ink" strokeWidth="1.5" />
        {Array.from({ length: 60 }, (_, i) => {
          const hour = i % 5 === 0
          const quarter = i % 15 === 0
          return (
            <line
              key={i}
              x1="56"
              x2="56"
              y1={6}
              y2={quarter ? 16 : hour ? 13 : 9}
              className="stroke-ink"
              strokeWidth={quarter ? 3 : hour ? 2 : 1}
              transform={`rotate(${i * 6} 56 56)`}
            />
          )
        })}
        {ready && (
          <>
            <line x1="56" y1="60" x2="56" y2="31" className="stroke-ink" strokeWidth="5" strokeLinecap="round" transform={`rotate(${hourDeg} 56 56)`} />
            <line x1="56" y1="62" x2="56" y2="19" className="stroke-ink" strokeWidth="3" strokeLinecap="round" transform={`rotate(${minDeg} 56 56)`} />
            <line x1="56" y1="64" x2="56" y2="15" className="stroke-ember" strokeWidth="2" strokeLinecap="round" transform={`rotate(${secDeg} 56 56)`} />
          </>
        )}
        <circle cx="56" cy="56" r="4.5" className="fill-lime stroke-ink" strokeWidth="1.5" />
      </svg>
      <div className="flex flex-col gap-[6px]">
        <p className="type-label text-muted uppercase">Local time</p>
        <p className="type-h3 tabular-nums">
          {ready ? (
            <time dateTime={`${pad(t.h)}:${pad(t.m)}`}>
              {pad(t.h)}:{pad(t.m)}
            </time>
          ) : (
            <span aria-label="Loading local time">--:--</span>
          )}
        </p>
        <p className="type-body-s text-muted">{office.zoneLabel}</p>
        {st && (
          <p
            className={`type-label inline-flex w-fit items-center gap-8 rounded-pill normal-case px-[10px] py-4 ${
              st.open ? 'bg-lime text-ink' : 'border border-ink bg-paper text-ink'
            }`}
          >
            <span aria-hidden="true" className={`size-8 rounded-full ${st.open ? 'bg-ink' : 'bg-ember'}`} />
            {st.text}
          </p>
        )}
      </div>
    </div>
  )
}
