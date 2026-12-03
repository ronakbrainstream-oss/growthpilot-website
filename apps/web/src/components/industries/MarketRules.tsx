import { SectionHead } from '@/components/section/SectionHead'
import { hub } from '@/content/industries'

/**
 * Figma: "<section> Built for your market (India · UAE · UK rules)" (70:9025) — rules table per market.
 * LEGAL REVIEW: summaries only; must be checked by a lawyer before launch (Figma dev note 02). Keep the note.
 */
export function MarketRules() {
  const m = hub.market
  return (
    <section aria-labelledby="market-title" className="on-dark bg-ink text-white">
      <div className="container-site flex flex-col gap-40 py-96 lg:py-[112px]">
        <SectionHead
          id="market-title"
          eyebrow={m.eyebrow}
          title={m.title}
          dark
          asideWidth={504}
          aside={<p className="type-body text-paper-muted">{m.intro}</p>}
        />
        <div data-reveal className="overflow-x-auto">
          <table className="w-full min-w-[960px] border-collapse text-left">
            <caption className="sr-only">Data, messaging, tax and working-hours rules by market</caption>
            <thead>
              <tr className="border-b border-white">
                <th scope="col" className="type-label w-[184px] pb-12 font-normal text-paper-muted">
                  Market
                </th>
                {m.columns.map((c) => (
                  <th key={c} scope="col" className="type-label pr-24 pb-12 font-normal text-paper-muted">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {m.rows.map((r) => (
                <tr key={r.market} className="border-b border-white">
                  <th scope="row" className="type-title py-[22px] pr-24 align-middle font-medium">
                    {r.market}
                  </th>
                  {r.cells.map((c, i) => (
                    <td key={i} className="type-body-s py-[22px] pr-24 align-middle">
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="type-body-s -mt-16 text-paper-muted">{m.note}</p>
      </div>
    </section>
  )
}
