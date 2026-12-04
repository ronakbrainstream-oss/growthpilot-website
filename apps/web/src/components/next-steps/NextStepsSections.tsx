import { ArrowUpRight, CalendarPlus } from 'lucide-react'
import Link from 'next/link'

import { revealDelay } from '@/components/motion/reveal'
import { Eyebrow } from '@/components/section/Eyebrow'
import { SectionHead } from '@/components/section/SectionHead'
import { booked, host, noEmail, reading, thankYou } from '@/content/next-steps'

import { GreetingTitle } from './FirstName'
import { SlotPicker } from './SlotPicker'

function Host({ note, label }: { note: string; label: string }) {
  return (
    <div className="flex items-center gap-16">
      <span aria-hidden="true" className="type-title flex size-56 shrink-0 items-center justify-center rounded-sm bg-lime text-ink">
        {host.initials}
      </span>
      <div className="flex flex-col">
        <p className="type-title">
          {host.name} — {label}
        </p>
        <p className="type-body-s text-paper-muted">{note}</p>
      </div>
    </div>
  )
}

function Facts({ items }: { items: { label: string; value: string }[] }) {
  return (
    <dl className="grid border-t border-white pt-20 sm:grid-cols-3">
      {items.map((f, i) => (
        <div key={f.label} className={`flex flex-col gap-8 py-8 sm:py-0 sm:pr-20 ${i > 0 ? 'sm:border-l sm:border-white sm:pl-20' : ''}`}>
          <dt className="type-label text-paper-muted">{f.label}</dt>
          <dd className="type-body m-0">{f.value}</dd>
        </div>
      ))}
    </dl>
  )
}

/** Figma: "<section> Thank-you — confirmation + book now" — greeting, host, three promises; slot picker right. */
export function ThankYouHero() {
  return (
    <section aria-labelledby="thanks-title" className="on-dark bg-ink text-white">
      <div className="container-site hero-fade grid items-start gap-48 py-64 lg:grid-cols-[minmax(320px,1fr)_minmax(0,520px)] lg:gap-80 lg:py-[112px]">
        <div className="flex flex-col gap-32">
          <div className="flex flex-col gap-24">
            <Eyebrow tone="lime">{thankYou.eyebrow}</Eyebrow>
            <GreetingTitle kind="thank-you" id="thanks-title" />
            <p className="type-body-l text-paper-muted">{thankYou.intro}</p>
          </div>
          <Host note={thankYou.hostNote} label={host.role} />
          <Facts items={thankYou.facts} />
        </div>
        <SlotPicker />
      </div>
    </section>
  )
}

/** Figma: "<section> What happens next" — three timed steps, each with what you get. */
export function WhatHappensNext() {
  const s = thankYou.steps
  return (
    <section aria-labelledby="next-title" className="bg-white text-ink">
      <div className="container-site flex flex-col gap-48 py-96 lg:py-[112px]">
        <SectionHead id="next-title" eyebrow="01 — What happens next" eyebrowTone="ember" title={s.title} aside={<p className="type-body text-muted">{s.intro}</p>} />
        <ol className="grid gap-24 lg:grid-cols-3">
          {s.items.map((it, i) => (
            <li key={it.title} data-reveal style={revealDelay(i)} className="flex flex-col gap-12 border-t border-ink pt-24">
              <span className="type-h3 text-ember-text">{String(i + 1).padStart(2, '0')}</span>
              <p className="type-label text-muted">{it.when}</p>
              <h3 className="type-title">{it.title}</h3>
              <p className="type-body text-muted">{it.text}</p>
              <p className="type-body-s mt-auto">
                <span className="text-muted">You get:</span> {it.get}
              </p>
            </li>
          ))}
        </ol>
        <p data-reveal className="flex flex-col gap-4 rounded-md bg-paper p-24 sm:flex-row sm:gap-12">
          <span className="type-ui">{thankYou.missed.title}</span>
          <span className="type-body text-muted">{thankYou.missed.text}</span>
        </p>
      </div>
    </section>
  )
}

/** Figma: "<section> Call booked — confirmation + calendar" — greeting + host left, the booking card right. */
export function BookedHero() {
  const c = booked.call
  return (
    <section aria-labelledby="booked-title" className="on-dark bg-ink text-white">
      <div className="container-site hero-fade grid items-start gap-48 py-64 lg:grid-cols-[minmax(320px,1fr)_minmax(0,520px)] lg:gap-80 lg:py-[112px]">
        <div className="flex flex-col gap-32">
          <div className="flex flex-col gap-24">
            <Eyebrow tone="lime">{booked.eyebrow}</Eyebrow>
            <GreetingTitle kind="booked" id="booked-title" />
            <p className="type-body-l text-paper-muted">{booked.intro}</p>
          </div>
          <Host note={booked.hostNote} label="your host" />
          <Facts items={booked.facts} />
        </div>
        <div className="flex flex-col gap-24 rounded-md bg-white p-32 text-ink">
          <p className="type-label text-ember-text">Your call</p>
          <div className="flex items-center gap-24">
            <p className="flex w-[96px] shrink-0 flex-col items-center rounded-sm bg-ink py-12 text-white">
              <span className="type-label text-lime">{c.weekday}</span>
              <span className="type-h2">{c.day}</span>
              <span className="type-label">{c.month}</span>
            </p>
            <div className="flex flex-col gap-4">
              <p className="type-h3">{c.time}</p>
              <p className="type-body">{c.date}</p>
              <p className="type-body-s text-muted">{c.timezone}</p>
            </div>
          </div>
          <dl className="flex flex-col">
            {c.rows.map((r) => (
              <div key={r.label} className="flex justify-between gap-16 border-t border-ink/20 py-12">
                <dt className="type-body-s text-muted">{r.label}</dt>
                <dd className="type-body-s m-0 text-right">{r.value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-col gap-12">
            <p className="type-label flex items-center gap-8">
              <CalendarPlus aria-hidden="true" size={16} strokeWidth={2} />
              Add to calendar
            </p>
            {/* LAUNCH CHECK: calendar files come from the booking tool. */}
            <ul className="flex flex-wrap gap-8">
              {c.calendars.map((cal) => (
                <li key={cal} className="type-body-s rounded-pill border border-ink/30 px-[14px] py-8">
                  {cal}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-12 border-t border-ink/20 pt-16">
            <p className="type-body-s text-muted">{c.policy}</p>
            <p className="flex gap-16">
              <Link href="/contact#book" className="type-ui underline underline-offset-4">
                Reschedule
              </Link>
              <Link href="/contact#book" className="type-ui underline underline-offset-4">
                Cancel
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Figma: "<section> Before the call — prepare + agenda" — three prep points, the 15-minute agenda, file note. */
export function BeforeTheCall() {
  const p = booked.prepare
  return (
    <section aria-labelledby="prepare-title" className="bg-white text-ink">
      <div className="container-site flex flex-col gap-48 py-96 lg:py-[112px]">
        <SectionHead id="prepare-title" eyebrow="01 — Before the call" eyebrowTone="ember" title={p.title} aside={<p className="type-body text-muted">{p.intro}</p>} />
        <div className="grid gap-48 lg:grid-cols-2 lg:gap-80">
          <ul className="flex flex-col">
            {p.items.map((it, i) => (
              <li key={it.title} data-reveal style={revealDelay(i)} className="flex flex-col gap-8 border-t border-ink py-20">
                <h3 className="type-title">{it.title}</h3>
                <p className="type-body text-muted">{it.text}</p>
              </li>
            ))}
          </ul>
          <div data-reveal style={revealDelay(1)} className="flex flex-col gap-16 rounded-md bg-paper p-32">
            <h3 className="type-label text-ember-text">The 15-minute agenda</h3>
            <ol className="flex flex-col">
              {p.agenda.map((a) => (
                <li key={a.time} className="grid gap-4 border-t border-ink/20 py-16 sm:grid-cols-[96px_1fr] sm:gap-16">
                  <span className="type-label pt-[3px]">{a.time}</span>
                  <span className="flex flex-col gap-4">
                    <span className="type-ui">{a.title}</span>
                    <span className="type-body-s text-muted">{a.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <p data-reveal className="type-body rounded-md border border-ink p-20">
          {p.files}
        </p>
      </div>
    </section>
  )
}

/** Figma: "<section> While you wait — proof + reading" — three linked reading cards. */
export function WhileYouWait({ title }: { title: string }) {
  return (
    <section aria-labelledby="wait-title" className="bg-paper text-ink">
      <div className="container-site flex flex-col gap-48 py-96 lg:py-[112px]">
        <SectionHead id="wait-title" eyebrow="02 — While you wait" eyebrowTone="ember" title={title} />
        <ul className="grid gap-24 lg:grid-cols-3">
          {reading.map((r, i) => (
            <li key={r.title} data-reveal style={revealDelay(i)}>
              <Link href={r.href} className="group flex h-full flex-col gap-16 rounded-md bg-white p-32 transition-colors duration-[var(--duration-fast)] hover:bg-ink hover:text-white">
                <span className="flex items-center justify-between gap-16">
                  <span className="type-label text-ember-text group-hover:text-lime">{r.eyebrow}</span>
                  <ArrowUpRight aria-hidden="true" size={20} strokeWidth={2} />
                </span>
                <span className="type-title">{r.title}</span>
                <span className="type-body-s mt-auto text-muted group-hover:text-paper-muted">{r.meta}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** Figma: "<section> No email? / urgent" — what to do if the email does not arrive, plus office phone numbers. */
export function NoEmail() {
  return (
    <section aria-labelledby="no-email-title" className="on-dark bg-ink text-white">
      <div className="container-site flex flex-col gap-32 py-64 lg:flex-row lg:items-center lg:justify-between lg:gap-64">
        <div className="flex max-w-[640px] flex-col gap-12">
          <h2 id="no-email-title" className="type-h3">
            {noEmail.title}
          </h2>
          <p className="type-body text-paper-muted">{noEmail.text}</p>
        </div>
        <dl className="flex flex-wrap gap-x-40 gap-y-16">
          {noEmail.phones.map((p) => (
            <div key={p.label} className="flex flex-col gap-4">
              <dt className="type-label text-lime">{p.label}</dt>
              <dd className="type-body m-0">
                <a href={`tel:${p.value.replace(/\s/g, '')}`} className="hover:underline hover:underline-offset-4">
                  {p.value}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
