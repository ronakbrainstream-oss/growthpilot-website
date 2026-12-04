import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

import { revealDelay } from '@/components/motion/reveal'
import { Eyebrow } from '@/components/section/Eyebrow'
import { SectionHead } from '@/components/section/SectionHead'
import { CaseCard } from '@/components/work/CaseCard'
import type { CaseDetail } from '@/content/case-studies'
import type { CaseStudy } from '@/content/work'

/** Figma: "<section> Results — numbers you can check" — four metrics, each with before / window / source. */
export function CaseResults({ data }: { data: CaseDetail['results'] }) {
  return (
    <section aria-labelledby="results-title" className="bg-white text-ink">
      <div className="container-site flex flex-col gap-48 py-96 lg:py-[112px]">
        <SectionHead
          id="results-title"
          eyebrow="01 — Results"
          eyebrowTone="ember"
          title="Four numbers. Each one you can check."
          aside={<p className="type-body text-muted">Every result shows the starting point, the time window and where the number comes from. Client approved for publication.</p>}
        />
        <ul className="grid gap-24 sm:grid-cols-2 lg:grid-cols-4">
          {data.metrics.map((m, i) => (
            <li key={m.label} data-reveal style={revealDelay(i)} className="flex flex-col gap-20 rounded-md border border-ink p-24">
              <div className="flex flex-col gap-8">
                <p className="type-mobile-display lg:text-[64px] lg:leading-[1] lg:font-medium lg:tracking-[-0.03em]">{m.value}</p>
                <h3 className="type-title">{m.label}</h3>
              </div>
              <dl className="mt-auto flex flex-col">
                {[
                  ['Before', m.before],
                  ['Window', m.window],
                  ['Source', m.source],
                ].map(([k, v]) => (
                  <div key={k} className="flex flex-col gap-4 border-t border-ink/20 py-[10px]">
                    <dt className="type-label text-muted">{k}</dt>
                    <dd className="type-body-s m-0">{v}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
        <p data-reveal className="flex flex-col gap-8 rounded-md bg-paper p-24 lg:flex-row lg:gap-24">
          <span className="type-label shrink-0 pt-[3px] text-ember-text">What did not move</span>
          <span className="type-body">{data.didNotMove}</span>
        </p>
      </div>
    </section>
  )
}

/** Figma: "<section> The problem" — head left, three ruled points (value 60) right. */
export function CaseProblem({ data }: { data: CaseDetail['problem'] }) {
  return (
    <section aria-labelledby="problem-title" className="bg-paper text-ink">
      <div className="container-site grid gap-48 py-96 lg:grid-cols-[minmax(0,520px)_minmax(320px,1fr)] lg:gap-80 lg:py-[112px]">
        <div data-reveal className="flex flex-col gap-16">
          <Eyebrow tone="ember">02 — The problem</Eyebrow>
          <h2 id="problem-title" className="type-mobile-h2 lg:type-h2">
            {data.title}
          </h2>
          <p className="type-body-l text-muted">{data.intro}</p>
        </div>
        <ul className="flex flex-col">
          {data.points.map((p, i) => (
            <li key={p.title} data-reveal style={revealDelay(i)} className="flex flex-col gap-12 border-t border-ink py-24 sm:flex-row sm:gap-32">
              <p className="type-mobile-h2 lg:type-h2 shrink-0 sm:w-[200px]">{p.value}</p>
              <div className="flex min-w-0 flex-col gap-8">
                <h3 className="type-title">{p.title}</h3>
                <p className="type-body text-muted">{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** Figma: "<section> What we built — system diagram" — four numbered columns joined by arrows, then the handoff rule. */
export function CaseBuilt({ data }: { data: CaseDetail['built'] }) {
  return (
    <section aria-labelledby="built-title" className="on-dark bg-ink text-white">
      <div className="container-site flex flex-col gap-48 py-96 lg:py-[112px]">
        <SectionHead id="built-title" eyebrow="03 — What we built" eyebrowTone="lime" title={data.title} dark titleWidth={880} />
        <ol className="grid gap-16 lg:grid-cols-4 lg:gap-32">
          {data.columns.map((c, i) => (
            <li key={c.label} data-reveal style={revealDelay(i)} className="relative flex flex-col gap-16 rounded-md border border-white/40 p-24">
              <h3 className="type-label text-lime">
                {String(i + 1).padStart(2, '0')} · {c.label}
              </h3>
              <ul className="flex flex-col gap-8">
                {c.items.map((it) => (
                  <li key={it} className="type-body">
                    {it}
                  </li>
                ))}
              </ul>
              {i < data.columns.length - 1 && (
                <ArrowRight aria-hidden="true" size={20} strokeWidth={2} className="absolute top-1/2 -right-[26px] hidden -translate-y-1/2 text-lime lg:block" />
              )}
            </li>
          ))}
        </ol>
        <p data-reveal className="type-body rounded-md bg-ink2 p-24">
          {data.rule}
        </p>
      </div>
    </section>
  )
}

/** Figma: "<section> How it went — timeline + trade-offs" — four steps, then what we changed our minds on. */
export function CaseTimeline({ data }: { data: CaseDetail['timeline'] }) {
  return (
    <section aria-labelledby="timeline-title" className="bg-white text-ink">
      <div className="container-site flex flex-col gap-48 py-96 lg:py-[112px]">
        <SectionHead id="timeline-title" eyebrow="04 — How it went" eyebrowTone="ember" title={data.title} />
        <ol className="grid gap-24 border-t border-ink pt-24 sm:grid-cols-2 lg:grid-cols-4">
          {data.steps.map((s, i) => (
            <li key={s.when} data-reveal style={revealDelay(i)} className="flex flex-col gap-8">
              <p className="type-label text-ember-text">{s.when}</p>
              <h3 className="type-title">{s.title}</h3>
              <p className="type-body text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
        <div data-reveal className="flex flex-col gap-20 rounded-md bg-paper p-32">
          <h3 className="type-label">What we changed our minds on</h3>
          <ul className="grid gap-24 lg:grid-cols-3">
            {data.changes.map((c) => (
              <li key={c.title} className="flex flex-col gap-8">
                <p className="type-ui">{c.title}</p>
                <p className="type-body text-muted">{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/** Figma: "<section> Client quote (named, approved)" — large quote (60) with monogram attribution. */
export function CaseQuote({ data }: { data: CaseDetail['quote'] }) {
  return (
    <section aria-labelledby="quote-title" className="bg-paper text-ink">
      <figure data-reveal className="container-site flex flex-col gap-40 py-96 lg:py-[128px]">
        <h2 id="quote-title" className="type-label text-ember-text">
          05 — In their words
        </h2>
        <blockquote className="type-mobile-h2 lg:type-h2 max-w-[1100px]">{data.text}</blockquote>
        <figcaption className="flex flex-wrap items-center gap-16">
          <span aria-hidden="true" className="type-title flex size-56 items-center justify-center rounded-sm bg-ink text-lime">
            {data.initials}
          </span>
          <span className="flex flex-col">
            <span className="type-title">{data.author}</span>
            <span className="type-body-s text-muted">{data.note}</span>
          </span>
        </figcaption>
      </figure>
    </section>
  )
}

/** Figma: "<section> Stack + team" — tool groups left (names only, no brand marks), team table right. */
export function CaseStack({ data }: { data: CaseDetail['stack'] }) {
  return (
    <section aria-labelledby="stack-title" className="bg-white text-ink">
      <div className="container-site flex flex-col gap-48 py-96 lg:py-[112px]">
        <SectionHead id="stack-title" eyebrow="06 — Stack and team" eyebrowTone="ember" title="Built on tools they already paid for." />
        <div className="grid grid-cols-[minmax(0,1fr)] gap-48 lg:grid-cols-2 lg:gap-64">
          <dl data-reveal className="flex flex-col">
            {data.groups.map((g) => (
              <div key={g.label} className="flex flex-col gap-12 border-t border-ink py-20 sm:flex-row sm:gap-24">
                <dt className="type-label shrink-0 pt-8 sm:w-[120px]">{g.label}</dt>
                <dd className="m-0 flex flex-wrap gap-8">
                  {g.items.map((t) => (
                    <span key={t} className="type-body-s rounded-pill bg-paper px-[14px] py-8">
                      {t}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
          <div data-reveal style={revealDelay(1)} className="flex flex-col gap-16">
            <h3 className="type-label">The team</h3>
            <table className="w-full border-collapse text-left">
              <tbody>
                {data.team.map((t) => (
                  <tr key={t.role} className="border-t border-ink">
                    <th scope="row" className="type-ui py-16 pr-16 align-top font-medium">
                      {t.role}
                    </th>
                    <td className="type-body-s py-16 pr-16 align-top text-muted">{t.text}</td>
                    <td className="type-label py-16 text-right align-top sm:whitespace-nowrap">{t.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Figma: "<section> Related cases" — three cards reusing the Work listing card. */
export function CaseRelated({ items }: { items: CaseStudy[] }) {
  return (
    <section aria-labelledby="more-title" className="bg-paper text-ink">
      <div className="container-site flex flex-col gap-48 py-96 lg:py-[112px]">
        <SectionHead
          id="more-title"
          eyebrow="07 — More work"
          eyebrowTone="ember"
          title="Similar problems, other industries."
          aside={
            <Link href="/work" className="type-ui underline underline-offset-4 hover:text-ember-text">
              All case studies
            </Link>
          }
        />
        <ul className="grid gap-x-24 gap-y-48 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((c, i) => (
            <li key={c.slug} data-reveal style={revealDelay(i)}>
              <CaseCard item={c} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
