import type { Metadata } from 'next'

import { NotFoundContent } from '@/components/not-found/NotFoundContent'

export const metadata: Metadata = { title: 'Page not found', robots: { index: false } }

/** Shown when a page calls notFound() (e.g. an unknown /services/<engine>). Unknown URLs use app/global-not-found.tsx. */
export default function NotFound() {
  return <NotFoundContent />
}
