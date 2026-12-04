'use client'

import { useMemo, useSyncExternalStore } from 'react'

/**
 * Query-string state for static pages (Work filter, Insights search + topics). The URL is the source of truth, so a
 * filtered view can be shared; the server snapshot is empty, so the static HTML shows the unfiltered list.
 * No useSearchParams (that would opt the page out of static rendering).
 */
const EVENT = 'query-params'

function subscribe(cb: () => void) {
  window.addEventListener('popstate', cb)
  window.addEventListener(EVENT, cb)
  return () => {
    window.removeEventListener('popstate', cb)
    window.removeEventListener(EVENT, cb)
  }
}

export function useQueryParams() {
  const search = useSyncExternalStore(subscribe, () => window.location.search, () => '')
  return useMemo(() => new URLSearchParams(search), [search])
}

/** Sets (or, with null/empty, removes) query params with replaceState and notifies every useQueryParams(). */
export function setQueryParams(updates: Record<string, string | null>) {
  const url = new URL(window.location.href)
  for (const [k, v] of Object.entries(updates)) {
    if (v) url.searchParams.set(k, v)
    else url.searchParams.delete(k)
  }
  window.history.replaceState(null, '', url)
  window.dispatchEvent(new Event(EVENT))
}
