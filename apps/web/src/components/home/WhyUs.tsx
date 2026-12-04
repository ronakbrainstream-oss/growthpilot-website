import { Check, X } from 'lucide-react'

import { TextLink } from '@/components/link/TextLink'
import { SectionHead } from '@/components/section/SectionHead'
import { whyUs } from '@/content/home'

/** Figma: "<section> Why us — typical agency vs growthpilot" (90:5856) — 6-row comparison table on dark. */
export function WhyUs() {
  const { columns, rows } = whyUs
  return (
    <section aria-labelledby="why-title" className="on-dark bg-ink text-white">
      <div className="container-site flex flex-col gap-56 py-96 lg:py-128">
        <SectionHead
          id="why-title"
          dark
          eyebrow={whyUs.eyebrow}
          title={whyUs.title}
          intro={whyUs.intro}
          aside={
            <TextLink href={whyUs.link.href} tone="plainDark">
              {whyUs.link.label}
            </TextLink>
          }
        />

        <div data-reveal className="relative overflow-x-auto">
          <table className="w-full min-w-[720px] border-separate border-spacing-0 text-left">
            <caption className="sr-only">How a typical agency compares with growthpilot.ai</caption>
            <colgroup>
              <col className="w-[22%]" />
              <col className="w-[39%]" />
              <col className="w-[39%]" />
            </colgroup>
            <thead>
              <tr>
                <td />
                <th scope="col" className="type-label p-24 text-paper-muted">
                  {columns.typical}
                </th>
                <th scope="col" className="type-label bg-ink2 p-24 text-lime">
                  {columns.us}
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.topic}>
                  <th
                    scope="row"
                    className="type-body border-t border-white py-[26px] pr-24 font-medium"
                  >
                    {r.topic}
                  </th>
                  <td className="border-t border-white px-24 py-[26px]">
                    <span className="type-body flex items-start gap-12 text-paper-muted">
                      <X aria-hidden="true" size={24} strokeWidth={2} className="shrink-0" />
                      <span>
                        <span className="sr-only">Typical agency: </span>
                        {r.typical}
                      </span>
                    </span>
                  </td>
                  <td className="border-t border-white bg-ink2 px-24 py-[26px]">
                    <span className="type-body flex items-start gap-12 font-medium">
                      <Check
                        aria-hidden="true"
                        size={24}
                        strokeWidth={2}
                        className="shrink-0 text-lime"
                      />
                      <span>
                        <span className="sr-only">growthpilot.ai: </span>
                        {r.us}
                      </span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
