import { revealDelay } from '@/components/motion/reveal'
import { Eyebrow } from '@/components/section/Eyebrow'
import { engines } from '@/content/service-catalogue'
import { mapper } from '@/content/services-page'

const engineName = Object.fromEntries(engines.map((e) => [e.key, e.name]))

/** Figma: "<section> Start from your problem (need → engine mapper)" (69:4618). A real table; chips link to the engine anchor. */
export function Mapper() {
  return (
    <section aria-labelledby="mapper-title" className="bg-white text-ink">
      <div className="container-site flex flex-col gap-40 py-96 lg:py-[112px]">
        <div data-reveal className="flex flex-col gap-16 lg:max-w-[880px]">
          <Eyebrow tone="ember">{mapper.eyebrow}</Eyebrow>
          <h2 id="mapper-title" className="type-mobile-h2 lg:type-h2">
            {mapper.title}
          </h2>
          <p className="type-body-l text-muted">{mapper.intro}</p>
        </div>

        <div data-reveal style={revealDelay(1)} className="relative overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <caption className="sr-only">Common problems, the engine to start with and a typical first project</caption>
            <thead>
              <tr className="border-b border-ink">
                {mapper.columns.map((c, i) => (
                  <th
                    key={c}
                    scope="col"
                    className={`type-label pb-12 font-medium text-muted uppercase ${
                      i === 0 ? 'w-[520px] pr-24' : i === 1 ? 'w-[324px] pr-24' : ''
                    }`}
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {mapper.rows.map((r) => (
                <tr key={r.problem} className="border-b border-ink/20">
                  <th scope="row" className="type-title py-20 pr-24 align-middle font-medium">
                    {r.problem}
                  </th>
                  <td className="py-20 pr-24 align-middle">
                    <a
                      href={`#${r.engine}`}
                      className="type-label inline-flex rounded-pill bg-ink px-12 py-[6px] text-lime uppercase
                        transition-colors duration-[var(--duration-fast)] hover:bg-ink2"
                    >
                      {engineName[r.engine]}
                      <span className="sr-only"> engine — jump to section</span>
                    </a>
                  </td>
                  <td className="type-body py-20 align-middle text-muted">{r.project}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
