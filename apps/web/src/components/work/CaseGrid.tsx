'use client'

import { useMemo, useState } from 'react'

import { Button } from '@/components/button/Button'
import { engines, type EngineKey } from '@/content/service-catalogue'
import { caseIndustries, featured, listing, type CaseIndustry, type CaseStudy } from '@/content/work'
import { setQueryParams, useQueryParams } from '@/lib/use-query-params'

import { CaseCard } from './CaseCard'

type Filter = { engine: EngineKey | null; industry: CaseIndustry | null }

/**
 * Figma: "All cases" filter bar + grid (69:3530). Chip counts are over all cases. With no filter the grid lists the
 * cases that are not featured above; with a filter, the featured case is included when it matches. The filter is
 * kept in ?service=&industry= (lib/use-query-params) so a filtered view can be shared. Buttons use aria-pressed; the result count is announced politely.
 */
export function CaseGrid({ cases }: { cases: CaseStudy[] }) {
  const params = useQueryParams()
  const filter: Filter = {
    engine: engines.find((e) => e.key === params.get('service'))?.key ?? null,
    industry: caseIndustries.find((i) => i.key === params.get('industry'))?.key ?? null,
  }
  const [shown, setShown] = useState(listing.pageSize)

  const update = (next: Filter) => {
    setShown(listing.pageSize)
    setQueryParams({ service: next.engine, industry: next.industry })
  }

  const active = filter.engine !== null || filter.industry !== null
  const results = useMemo(
    () =>
      cases.filter(
        (c) =>
          (active || c.slug !== featured.slug) &&
          (!filter.engine || c.engine === filter.engine) &&
          (!filter.industry || c.industry === filter.industry),
      ),
    [cases, active, filter.engine, filter.industry],
  )
  const total = active ? results.length : cases.length - 1

  const groups = [
    {
      label: 'Service',
      chips: engines.map((e) => ({ key: e.key, label: e.name, count: cases.filter((c) => c.engine === e.key).length })),
      value: filter.engine,
      set: (key: string | null) => update({ ...filter, engine: key as EngineKey | null }),
    },
    {
      label: 'Industry',
      chips: caseIndustries.map((i) => ({ key: i.key, label: i.label, count: cases.filter((c) => c.industry === i.key).length })),
      value: filter.industry,
      set: (key: string | null) => update({ ...filter, industry: key as CaseIndustry | null }),
    },
  ]

  return (
    <>
      <div className="flex flex-col gap-16 border-y border-ink py-20" role="group" aria-label="Filter cases">
        {groups.map((g) => (
          <div key={g.label} className="flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-24">
            <p className="type-label w-[88px] shrink-0 text-muted">{g.label}</p>
            <ul className="flex flex-wrap gap-8">
              {[{ key: null, label: 'All', count: cases.length }, ...g.chips].map((chip) => {
                const on = g.value === chip.key
                return (
                  <li key={chip.key ?? 'all'}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => g.set(chip.key)}
                      className={`type-body-s flex items-center gap-8 rounded-pill border px-[14px] py-8 transition-colors duration-[var(--duration-fast)] ${
                        on ? 'border-ink bg-ink text-white' : 'border-ink/30 bg-white text-ink hover:border-ink'
                      }`}
                    >
                      {chip.label}
                      <span className={`text-[14px] ${on ? 'text-paper-muted' : 'text-muted'}`}>{chip.count}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>

      <p className="type-body-s text-muted" aria-live="polite">
        Showing {Math.min(shown, results.length)} of {total}
      </p>

      {results.length > 0 ? (
        <ul className="grid gap-x-24 gap-y-48 sm:grid-cols-2 lg:grid-cols-3">
          {results.slice(0, shown).map((c) => (
            <li key={c.slug}>
              <CaseCard item={c} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-col items-start gap-16 rounded-md bg-paper p-32">
          <p className="type-title">No case in this combination yet.</p>
          <p className="type-body text-muted">We have built for 10 industries — the playbook usually carries over. Ask us about yours.</p>
          <Button href={listing.footerCta.href}>{listing.footerCta.label}</Button>
        </div>
      )}

      {shown < results.length && (
        <div className="flex justify-center">
          <button type="button" onClick={() => setShown((n) => n + listing.pageSize)} className="type-ui rounded-pill border border-ink px-24 py-12 hover:bg-paper">
            Load more
          </button>
        </div>
      )}
    </>
  )
}
