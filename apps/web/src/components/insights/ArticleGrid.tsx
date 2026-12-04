'use client'

import { useState } from 'react'

import { listing, topics, type Article, type TopicKey } from '@/content/insights'
import { setQueryParams, useQueryParams } from '@/lib/use-query-params'

import { ArticleCard } from './ArticleCard'

/**
 * Figma: "<section> Latest — topic tabs + grid" — topic tabs with counts (?topic=, same keys as the Resources menu),
 * sort, 3-column grid of 9 then "Load more". Search (?q=) matches title, excerpt and tags. Without a filter or search
 * the featured article (shown in the hero) is left out of the grid.
 */
export function ArticleGrid({ articles }: { articles: Article[] }) {
  // The featured article comes first (lib/content) and is shown in the hero.
  const featuredSlug = articles[0]?.slug
  const params = useQueryParams()
  const topic = (topics.find((t) => t.key === params.get('topic'))?.key ?? null) as TopicKey | null
  const q = (params.get('q') ?? '').trim().toLowerCase()
  const oldest = params.get('sort') === 'oldest'
  const [shown, setShown] = useState(listing.pageSize)

  const filtered = articles
    .filter((a) => (topic || q ? true : a.slug !== featuredSlug))
    .filter((a) => !topic || a.topic === topic)
    .filter((a) => !q || [a.title, a.excerpt, ...a.tags].join(' ').toLowerCase().includes(q))
    .sort((a, b) => (oldest ? 1 : -1) * a.published.iso.localeCompare(b.published.iso))

  const tabs = [{ key: null, label: 'All', count: articles.length }, ...topics.map((t) => ({ ...t, count: articles.filter((a) => a.topic === t.key).length }))]

  return (
    <div className="flex flex-col gap-40">
      <div className="flex flex-col gap-16 border-b border-ink pb-16 lg:flex-row lg:items-center lg:justify-between">
        <ul className="flex flex-wrap gap-8" aria-label="Topics">
          {tabs.map((t) => {
            const on = topic === t.key
            return (
              <li key={t.key ?? 'all'}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => {
                    setShown(listing.pageSize)
                    setQueryParams({ topic: t.key })
                  }}
                  className={`type-body-s flex items-center gap-8 rounded-pill border px-[14px] py-8 transition-colors duration-[var(--duration-fast)] ${
                    on ? 'border-ink bg-ink text-white' : 'border-ink/30 bg-white text-ink hover:border-ink'
                  }`}
                >
                  {t.label}
                  <span className={`text-[14px] ${on ? 'text-paper-muted' : 'text-muted'}`}>{t.count}</span>
                </button>
              </li>
            )
          })}
        </ul>
        <label className="type-body-s flex items-center gap-8">
          <span className="text-muted">Sort:</span>
          <select
            value={oldest ? 'oldest' : 'newest'}
            onChange={(e) => setQueryParams({ sort: e.target.value === 'oldest' ? 'oldest' : null })}
            className="type-ui rounded-pill border border-ink/30 bg-white px-12 py-8"
          >
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
          </select>
        </label>
      </div>

      <p className="sr-only" aria-live="polite">
        {filtered.length} articles
      </p>

      {filtered.length > 0 ? (
        <ul className="grid gap-x-24 gap-y-48 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.slice(0, shown).map((a) => (
            <li key={a.slug}>
              <ArticleCard article={a} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-col items-start gap-12 rounded-md bg-paper p-32">
          <p className="type-title">Nothing matches “{params.get('q')}” yet.</p>
          <button type="button" onClick={() => setQueryParams({ q: null, topic: null })} className="type-ui underline underline-offset-4">
            Clear search and topics
          </button>
        </div>
      )}

      {shown < filtered.length && (
        <div className="flex justify-center">
          <button type="button" onClick={() => setShown((n) => n + listing.pageSize)} className="type-ui rounded-pill border border-ink px-24 py-12 hover:bg-paper">
            Load more articles
          </button>
        </div>
      )}
    </div>
  )
}
