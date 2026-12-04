import { revealDelay } from '@/components/motion/reveal'
import { Eyebrow } from '@/components/section/Eyebrow'
import { SectionHead } from '@/components/section/SectionHead'
import { pods } from '@/content/dedicated-teams'

const seatNames = { Lead: 'tech lead', Eng: 'engineer', QA: 'QA engineer', PM: 'product manager', UX: 'designer' }

/**
 * Figma: "<section> Team shapes — 3 pods" (71:9996) — three pod cards (middle one ink, "Most chosen") with a seat
 * diagram, then "Then pick the hours": full-time · part-time · hour bank.
 */
export function Pods() {
  return (
    <section aria-labelledby="pods-title" className="bg-paper text-ink">
      <div className="container-site flex flex-col gap-40 py-96 lg:py-[112px]">
        <SectionHead id="pods-title" eyebrow={pods.eyebrow} eyebrowTone="ember" title={pods.title} intro={pods.intro} titleWidth={880} />

        <ul className="grid items-start gap-24 lg:grid-cols-3">
          {pods.items.map((p, i) => {
            const dark = p.featured
            return (
              <li
                key={p.name}
                data-reveal
                style={revealDelay(i)}
                className={`flex flex-col gap-16 rounded-md p-32 ${dark ? 'on-dark bg-ink text-white' : 'bg-white'}`}
              >
                <p className="flex min-h-28 items-center justify-between gap-12">
                  <span className={`type-label ${dark ? 'text-lime' : 'text-ember-text'}`}>{p.name}</span>
                  {p.featured && <span className="type-label rounded-pill bg-lime px-[10px] py-4 text-ink">Most chosen</span>}
                </p>
                <h3 className="type-h3">{p.size}</h3>
                <p className={`type-body-s ${dark ? 'text-paper-muted' : 'text-muted'}`}>{p.makeup}</p>
                <ul className="flex flex-wrap gap-[6px]" aria-label={`Seats: ${p.seats.map((s) => seatNames[s]).join(', ')}`}>
                  {p.seats.map((s, j) => {
                    const lead = s === 'Lead' || s === 'PM'
                    return (
                      <li
                        key={j}
                        aria-hidden="true"
                        className={`type-label grid size-48 place-items-center rounded-full border normal-case ${
                          lead
                            ? `bg-lime text-ink ${dark ? 'border-white' : 'border-ink'}`
                            : dark
                              ? 'border-white bg-ink2 text-white'
                              : 'border-ink bg-paper text-ink'
                        }`}
                      >
                        {s}
                      </li>
                    )
                  })}
                </ul>
                <div className={`flex flex-col gap-4 border-t pt-16 ${dark ? 'border-white' : 'border-ink'}`}>
                  <p className={`type-label ${dark ? 'text-paper-muted' : 'text-muted'}`}>Best for</p>
                  <p className="type-body-s">{p.bestFor}</p>
                </div>
              </li>
            )
          })}
        </ul>

        <div data-reveal className="flex flex-col gap-20 pt-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-baseline lg:gap-24">
            <Eyebrow tone="ember">{pods.hoursLabel}</Eyebrow>
            <p className="type-body text-muted">{pods.hoursIntro}</p>
          </div>
          <ul className="grid overflow-hidden rounded-md bg-white lg:grid-cols-3">
            {pods.hours.map((h, i) => (
              <li
                key={h.name}
                className={`flex flex-col gap-[10px] px-32 py-[28px] ${i > 0 ? 'border-t border-ink lg:border-t-0 lg:border-l' : ''}`}
              >
                <h3 className="type-label text-ember-text">{h.name}</h3>
                <p className="type-h3">{h.title}</p>
                <p className="type-body-s text-muted">{h.detail}</p>
                <p className="type-ui">{h.bestFor}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
