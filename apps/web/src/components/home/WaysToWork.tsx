import { Button } from '@/components/button/Button'
import { TextLink } from '@/components/link/TextLink'
import { SectionHead } from '@/components/section/SectionHead'
import { waysToWork } from '@/content/home'

/** Figma: "<section> Ways to work — engagement models" (48:5604) — 3 models × 5 criteria, middle column featured (dark). */
export function WaysToWork() {
  const { criteria, models } = waysToWork
  return (
    <section aria-labelledby="ways-title" className="bg-white text-ink">
      <div className="container-site flex flex-col gap-56 py-96 lg:py-128">
        <SectionHead
          id="ways-title"
          eyebrow={waysToWork.eyebrow}
          eyebrowTone="ember"
          title={waysToWork.title}
          aside={<p className="type-body text-muted">{waysToWork.intro}</p>}
        />

        <div data-reveal className="relative overflow-x-auto">
          <table className="w-full min-w-[960px] border-separate border-spacing-0 text-left">
            <caption className="sr-only">Engagement models compared</caption>
            <colgroup>
              <col className="w-[240px]" />
              <col />
              <col />
              <col />
            </colgroup>
            <thead>
              <tr>
                <td />
                {models.map((m) => (
                  <th
                    key={m.name}
                    scope="col"
                    className={`h-[112px] px-24 align-middle font-normal ${m.featured ? 'on-dark rounded-t-md bg-ink text-white' : ''}`}
                  >
                    <span className="flex flex-col gap-[6px]">
                      <span className="flex items-center gap-8">
                        <span
                          className={`type-label ${m.featured ? 'text-lime' : 'text-ember-text'}`}
                        >
                          {m.kicker}
                        </span>
                        {'badge' in m && m.badge && (
                          <span className="type-label rounded-pill bg-lime px-8 py-[2px] text-ink">
                            {m.badge}
                          </span>
                        )}
                      </span>
                      <span className="type-title">{m.name}</span>
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {criteria.map((c, row) => (
                <tr key={c}>
                  <th scope="row" className="type-ui h-[88px] border-t border-ink px-24">
                    {c}
                  </th>
                  {models.map((m) => (
                    <td
                      key={m.name}
                      className={`type-body-s h-[88px] px-24 ${m.featured ? 'border-t border-white bg-ink text-white' : 'border-t border-ink text-muted'}`}
                    >
                      {m.values[row]}
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <td className="h-[96px] border-t border-ink" />
                {models.map((m) =>
                  m.featured ? (
                    <td
                      key={m.name}
                      className="on-dark rounded-b-md border-t border-white bg-ink px-24"
                    >
                      <Button href={m.cta.href} variant="lime">
                        {m.cta.label}
                      </Button>
                    </td>
                  ) : (
                    <td key={m.name} className="border-t border-ink px-24">
                      <TextLink href={m.cta.href} tone="plainLight">
                        {m.cta.label}
                        <span className="sr-only">: {m.name}</span>
                      </TextLink>
                    </td>
                  ),
                )}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
