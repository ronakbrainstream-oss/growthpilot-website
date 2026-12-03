import { ClipboardCheck, Users } from 'lucide-react'

import { SectionHead } from '@/components/section/SectionHead'
import type { Solution } from '@/content/solutions'

/**
 * Figma: "<section> How it works — two-lane flow" (70:9400) — bordered table, step header row on paper, lane label
 * column (200) + five steps (228). Customer lane on white, business lane on ink with a lime label. A real <table> so
 * the lanes read row by row with a screen reader; scrolls sideways on narrow screens.
 */
export function Swimlane({ data }: { data: Solution['flow'] }) {
  return (
    <section aria-labelledby="flow-title" className="bg-white text-ink">
      <div className="container-site flex flex-col gap-48 py-96 lg:py-[112px]">
        <SectionHead id="flow-title" eyebrow="How it works" eyebrowTone="ember" title={data.title} intro={data.intro} titleWidth={880} />
        <div data-reveal className="overflow-x-auto rounded-md border border-ink">
          <table className="w-full min-w-[1100px] table-fixed border-collapse text-left">
            <colgroup>
              <col className="w-[200px]" />
            </colgroup>
            <thead className="bg-paper">
              <tr>
                <td className="p-20" />
                {data.steps.map((s, i) => (
                  <th key={s} scope="col" className="border-l border-ink p-20 font-normal">
                    <span className="type-label block text-ember-text">{String(i + 1).padStart(2, '0')}</span>
                    <span className="type-ui">{s}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-ink">
                <th scope="row" className="p-20 align-top font-normal">
                  <span className="type-label flex items-center gap-8">
                    <Users aria-hidden="true" size={18} strokeWidth={2} />
                    {data.customerLabel}
                  </span>
                </th>
                {data.customer.map((c) => (
                  <td key={c} className="type-body border-l border-ink p-20 align-top">
                    {c}
                  </td>
                ))}
              </tr>
              <tr className="bg-ink text-white">
                <th scope="row" className="p-20 align-top font-normal">
                  <span className="type-label flex items-center gap-8 text-lime">
                    <ClipboardCheck aria-hidden="true" size={18} strokeWidth={2} />
                    {data.businessLabel}
                  </span>
                </th>
                {data.business.map((b) => (
                  <td key={b} className="type-body border-l border-white/30 p-20 align-top">
                    {b}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
