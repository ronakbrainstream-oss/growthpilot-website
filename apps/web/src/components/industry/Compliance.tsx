import { SectionHead } from '@/components/section/SectionHead'
import type { IndustryDetail } from '@/content/industries'

/**
 * Figma: "<section> Compliance — next to the feature it affects" (63:5463) — market · rule · where we handle it.
 * LEGAL REVIEW before launch.
 */
export function Compliance({ data }: { data: IndustryDetail['compliance'] }) {
  return (
    <section aria-labelledby="compliance-title" className="bg-paper text-ink">
      <div className="container-site flex flex-col gap-56 py-96 lg:py-[128px]">
        <SectionHead
          id="compliance-title"
          eyebrow="Compliance"
          eyebrowTone="ember"
          title={data.title}
          asideWidth={544}
          aside={<p className="type-body text-muted">{data.intro}</p>}
        />
        <div data-reveal className="overflow-x-auto rounded-md border border-ink bg-white">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <caption className="sr-only">Rules by market and where the build handles them</caption>
            <thead>
              <tr className="border-b border-ink">
                <th scope="col" className="type-label w-[188px] py-16 pl-[28px] font-normal text-muted">
                  Market
                </th>
                <th scope="col" className="type-label w-[320px] py-16 font-normal text-muted">
                  Rule
                </th>
                <th scope="col" className="type-label py-16 pr-[28px] font-normal text-muted">
                  Where we handle it
                </th>
              </tr>
            </thead>
            <tbody>
              {data.rows.map((r) => (
                <tr key={r.market + r.rule} className="border-t border-ink first:border-t-0">
                  <th scope="row" className="type-ui py-[22px] pl-[28px] align-top font-medium">
                    {r.market}
                  </th>
                  <td className="type-body-s py-[22px] pr-24 align-top">{r.rule}</td>
                  <td className="type-body-s py-[22px] pr-[28px] align-top text-muted">{r.where}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
