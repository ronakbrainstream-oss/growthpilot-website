import { revealDelay } from '@/components/motion/reveal'
import { Eyebrow } from '@/components/section/Eyebrow'
import type { Solution } from '@/content/solutions'

/**
 * Figma: "<section> Works with + launch plan" (70:9560) — tool groups left (680, label 200 + chips), week-by-week
 * plan right (600, paper card) with what we need from you and what you sign off. Tools are names only (no brand marks).
 */
export function WorksWithPlan({ tools, plan }: { tools: Solution['worksWith']; plan: Solution['plan'] }) {
  return (
    <section aria-labelledby="tools-title" className="bg-white text-ink">
      <div className="container-site grid items-start gap-64 py-96 lg:grid-cols-[minmax(0,680px)_minmax(320px,1fr)] lg:py-[112px]">
        <div data-reveal className="flex flex-col gap-32">
          <div className="flex flex-col gap-16">
            <Eyebrow tone="ember">Works with your tools</Eyebrow>
            <h2 id="tools-title" className="type-h3">
              No new software for your team.
            </h2>
          </div>
          <dl className="flex flex-col">
            {tools.groups.map((g) => (
              <div key={g.name} className="flex flex-col gap-12 border-t border-ink py-20 sm:flex-row sm:gap-24">
                <dt className="type-label shrink-0 pt-8 sm:w-[200px]">{g.name}</dt>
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
        </div>
        <div data-reveal style={revealDelay(1)} className="flex flex-col gap-24 rounded-md bg-paper p-32">
          <h2 className="type-label text-ember-text">{plan.title}</h2>
          <ol className="flex flex-col">
            {plan.weeks.map((w, i) => (
              <li key={w.title} className={`flex gap-16 ${i > 0 ? 'border-t border-ink/20 pt-20' : ''} ${i < plan.weeks.length - 1 ? 'pb-20' : ''}`}>
                <span className="type-label w-[72px] shrink-0 pt-4">Week {i + 1}</span>
                <div className="flex flex-col gap-8">
                  <h3 className="type-title">{w.title}</h3>
                  <p className="type-body">{w.text}</p>
                  <p className="type-body-s text-muted">From you: {w.fromYou}</p>
                  <p className="type-body-s rounded-sm border border-ink px-12 py-8">
                    <span className="type-label mr-8">You sign off</span>
                    {w.signOff}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
