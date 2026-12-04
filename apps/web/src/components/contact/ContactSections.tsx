import { ArrowUpRight, Megaphone, Rocket, ShieldCheck, Users } from 'lucide-react'

import { FaqJsonLd, FaqList } from '@/components/faq/FaqList'
import { revealDelay } from '@/components/motion/reveal'
import { Eyebrow } from '@/components/section/Eyebrow'
import { SectionHead } from '@/components/section/SectionHead'
import { contactFaq, contactTrust, inboxes, nextSteps, offices, type Inbox } from '@/content/contact'

import { OfficeClock } from './OfficeClock'

/** Figma: "<section> What happens next" (61:4509) — three steps on white. */
export function NextSteps() {
  return (
    <section aria-labelledby="next-title" className="bg-white text-ink">
      <div className="container-site flex flex-col gap-56 py-96 lg:py-128">
        <SectionHead id="next-title" eyebrow={nextSteps.eyebrow} eyebrowTone="ember" title={nextSteps.title} />
        <ol className="grid gap-24 lg:grid-cols-3 lg:gap-0">
          {nextSteps.steps.map((s, i) => (
            <li
              key={s.title}
              data-reveal
              style={revealDelay(i)}
              className="flex flex-col gap-[10px] border-t border-ink pt-24 lg:pr-32"
            >
              <p className="type-label flex gap-[10px] uppercase">
                <span>{String(i + 1).padStart(2, '0')}</span>
                <span className="text-muted">{s.when}</span>
              </p>
              <h3 className="type-title">{s.title}</h3>
              <p className="type-body text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

const inboxIcons: Record<Inbox['icon'], typeof Rocket> = {
  rocket: Rocket,
  shield: ShieldCheck,
  users: Users,
  megaphone: Megaphone,
}

/** Figma: "<section> Right inbox — sales, support, careers" (61:4533) — four inbox cards on paper. */
export function Inboxes() {
  return (
    <section aria-labelledby="inbox-title" className="bg-paper text-ink">
      <div className="container-site flex flex-col gap-56 py-96 lg:py-128">
        <SectionHead
          id="inbox-title"
          eyebrow={inboxes.eyebrow}
          eyebrowTone="ember"
          title={inboxes.title}
          aside={<p className="type-body text-muted">{inboxes.aside}</p>}
        />
        <ul className="grid gap-24 md:grid-cols-2 lg:grid-cols-4">
          {inboxes.items.map((b, i) => {
            const Icon = inboxIcons[b.icon]
            return (
              <li key={b.title} data-reveal style={revealDelay(i)} className="flex flex-col gap-12 rounded-md bg-white p-24">
                <span className="grid size-40 place-items-center rounded-sm bg-ink text-lime">
                  <Icon aria-hidden="true" size={20} strokeWidth={2} />
                </span>
                <h3 className="type-title">{b.title}</h3>
                <a
                  href={`mailto:${b.email}`}
                  className="type-ui w-fit underline decoration-1 underline-offset-4 hover:decoration-2"
                >
                  {b.email}
                </a>
                <p className="type-body-s text-muted">{b.text}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

/** Figma: "<section> Offices + time zones" (61:4576) — three offices with live local time. */
export function Offices() {
  return (
    <section aria-labelledby="offices-title" className="bg-white text-ink">
      <div className="container-site flex flex-col gap-56 py-96 lg:py-128">
        <SectionHead
          id="offices-title"
          eyebrow={offices.eyebrow}
          eyebrowTone="ember"
          title={offices.title}
          aside={<p className="type-body text-muted">{offices.aside}</p>}
        />
        <ul data-reveal className="grid overflow-hidden rounded-md border border-ink lg:grid-cols-3">
          {offices.items.map((o, i) => (
            <li
              key={o.country}
              className={`flex flex-col gap-[10px] p-24 lg:p-32 ${i > 0 ? 'border-t border-ink lg:border-t-0 lg:border-l' : ''}`}
            >
              <OfficeClock office={o} />
              <h3 className="type-h3">{o.country}</h3>
              <p className="type-label text-ember-text uppercase">{o.kind}</p>
              <p className="type-body text-muted">{o.focus}</p>
              <address className="type-body-s not-italic">{o.address}</address>
              <p className="type-body-s text-muted">{o.hoursLabel}</p>
              <a
                href={o.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="type-ui inline-flex w-fit items-center gap-4 underline decoration-1 underline-offset-4 hover:decoration-2"
              >
                Open in Maps<span className="sr-only">: {o.country} office (opens in a new tab)</span>
                <ArrowUpRight aria-hidden="true" size={16} strokeWidth={2} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** Figma: "<section> Trust — short" (61:4616) — two quotes and three facts on ink. */
export function ContactTrust() {
  return (
    <section aria-label="What clients say" className="on-dark bg-ink text-white">
      <div className="container-site grid gap-48 py-96 lg:grid-cols-[1fr_1fr_320px] lg:gap-64">
        {contactTrust.quotes.map((q, i) => (
          <figure key={q.who} data-reveal style={revealDelay(i)} className="flex flex-col gap-12">
            <blockquote className="type-title">“{q.quote}”</blockquote>
            <figcaption className="type-body-s text-paper-muted">{q.who}</figcaption>
          </figure>
        ))}
        <dl data-reveal style={revealDelay(2)} className="flex flex-col">
          {contactTrust.facts.map((f) => (
            <div key={f.label} className="flex flex-col gap-4 border-t border-white/20 py-[14px]">
              <dt className="type-label text-lime uppercase">{f.label}</dt>
              <dd className="type-body-s m-0">{f.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

/** Figma: "<section> FAQ — contact (FAQPage)" (61:4634) on paper. */
export function ContactFaq() {
  return (
    <section aria-labelledby="contact-faq-title" className="bg-paper text-ink">
      <div className="container-site flex flex-col gap-40 py-96 lg:flex-row lg:gap-96 lg:py-128">
        <div data-reveal className="flex flex-col gap-16 lg:w-[400px] lg:shrink-0">
          <Eyebrow tone="ember">{contactFaq.eyebrow}</Eyebrow>
          <h2 id="contact-faq-title" className="type-mobile-h2 lg:type-h2">
            {contactFaq.title}
          </h2>
        </div>
        <div data-reveal style={revealDelay(1)} className="flex-1">
          <FaqList items={contactFaq.items} />
        </div>
      </div>
      <FaqJsonLd items={contactFaq.items} />
    </section>
  )
}
