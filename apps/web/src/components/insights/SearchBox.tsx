'use client'

import { Search } from 'lucide-react'

import { setQueryParams, useQueryParams } from '@/lib/use-query-params'

/**
 * Figma: hero search field. Client-side search over title, excerpt and tags (dev note 02) — the query lives in
 * ?q= so results can be shared; submitting jumps to the results grid (#latest).
 */
export function SearchBox({ placeholder }: { placeholder: string }) {
  const q = useQueryParams().get('q') ?? ''
  return (
    <form
      role="search"
      action="/insights"
      onSubmit={(e) => {
        e.preventDefault()
        document.getElementById('latest')?.scrollIntoView({ behavior: 'smooth' })
      }}
      className="flex items-center gap-12 rounded-pill border border-white bg-transparent px-20 py-[14px] focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-lime"
    >
      <Search aria-hidden="true" size={20} strokeWidth={2} className="shrink-0 text-paper-muted" />
      <label htmlFor="insights-q" className="sr-only">
        Search insights
      </label>
      <input
        id="insights-q"
        name="q"
        type="search"
        value={q}
        onChange={(e) => setQueryParams({ q: e.target.value || null })}
        placeholder={placeholder}
        className="type-body w-full bg-transparent text-white placeholder:text-paper-muted focus:outline-none"
      />
    </form>
  )
}
