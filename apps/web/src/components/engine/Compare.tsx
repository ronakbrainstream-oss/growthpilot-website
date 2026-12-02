import { revealDelay } from '@/components/motion/reveal'
import { Eyebrow } from '@/components/section/Eyebrow'
import type { EngineHub } from '@/content/engine-hubs'

/** Figma: "<section> Workflow, chatbot or agent? (which fits)" — three options in one bordered box; "most asked" is dark. */
export function Compare({ compare }: { compare: EngineHub['compare'] }) {
  return (
    <section aria-labelledby="compare-title" className="bg-white text-ink">
      <div className="container-site flex flex-col gap-40 py-96 lg:py-[112px]">
        <div data-reveal className="flex flex-col gap-16 lg:max-w-[880px]">
          <Eyebrow tone="ember">Which one do you need?</Eyebrow>
          <h2 id="compare-title" className="type-mobile-h2 lg:type-h2">
            {compare.title}
          </h2>
          <p className="type-body-l text-muted">{compare.intro}</p>
        </div>

        <ul
          data-reveal
          style={revealDelay(1)}
          className="grid overflow-hidden rounded-md border border-ink lg:grid-cols-3"
        >
          {compare.options.map((o, i) => {
            const dark = Boolean(o.mostAsked)
            const rule = dark ? 'border-white/20' : 'border-ink'
            return (
              <li
                key={o.name}
                className={`flex flex-col gap-16 p-32 ${dark ? 'on-dark bg-ink text-white' : ''} ${
                  i > 0 ? 'border-t border-ink lg:border-t-0 lg:border-l' : ''
                }`}
              >
                <div className="flex min-h-[28px] items-center justify-between gap-12">
                  <h3 className={`type-label uppercase ${dark ? 'text-lime' : 'text-ember-text'}`}>{o.name}</h3>
                  {dark && (
                    <span className="type-label rounded-pill bg-lime px-[10px] py-4 text-ink uppercase">Most asked</span>
                  )}
                </div>
                <p className="type-h3">{o.title}</p>
                <p className={`type-body ${dark ? 'text-paper-muted' : 'text-muted'}`}>{o.text}</p>
                <dl className="flex flex-col">
                  {[
                    ['Example', o.example],
                    ['Choose it when', o.chooseWhen],
                    ['Typical build', o.typicalBuild],
                  ].map(([k, v]) => (
                    <div key={k} className={`flex flex-col gap-4 border-t pt-12 pb-12 ${rule}`}>
                      <dt className={`type-label uppercase ${dark ? 'text-paper-muted' : 'text-muted'}`}>{k}</dt>
                      <dd className="type-body-s m-0">{v}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
