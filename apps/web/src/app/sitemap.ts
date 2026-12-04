import type { MetadataRoute } from 'next'

import { caseHref } from '@/content/work'
import { industries, industryHref } from '@/content/industries'
import { articleHref } from '@/content/insights'
import { getArticles, getCases } from '@/lib/content'
import { serviceHref } from '@/content/service-catalogue'
import { getCatalogue } from '@/lib/services'
import { solutionHref, solutions } from '@/content/solutions'
import { absoluteUrl } from '@/lib/site'

/**
 * /sitemap.xml (linked from the footer). Every public, indexable page; the thank-you and call-booked confirmations
 * are noindex and left out. LAUNCH CHECK: add /careers, /privacy, /terms and /cookies once those pages exist.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [articles, cases, engines] = await Promise.all([getArticles(), getCases(), getCatalogue()])
  const paths = [
    '/',
    '/services',
    ...engines.map((e) => `/services/${e.key}`),
    ...engines.flatMap((e) => e.services.map((s) => serviceHref(e.key, s.slug))),
    '/dedicated-teams',
    '/industries',
    ...industries.map((i) => industryHref(i.slug)),
    ...solutions.map((s) => solutionHref(s.slug)),
    '/work',
    ...cases.map((c) => caseHref(c.slug)),
    '/insights',
    ...articles.map((a) => articleHref(a.slug)),
    '/about',
    '/contact',
  ]
  const modified = new Map(articles.map((a) => [articleHref(a.slug), (a.updated ?? a.published).iso]))
  return paths.map((p) => ({ url: absoluteUrl(p), lastModified: modified.get(p) }))
}
