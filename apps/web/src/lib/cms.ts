import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'
import config from '@payload-config'

import * as fallback from '@/content/navigation'
import { SITE_TAG } from '@/lib/revalidate'

export type NavLink = { label: string; href: string; hasMenu?: boolean }
export type FooterLink = { label: string; href: string; tag?: string }
export type FooterColumn = { heading: string; links: FooterLink[] }

export type SiteNavigation = {
  primary: NavLink[]
  contact: { label: string; href: string }
  cta: { label: string; shortLabel: string; href: string }
  footerColumns: FooterColumn[]
  legal: { label: string; href: string }[]
}

export type SiteFacts = {
  name: string
  description: string
  tagline: string
  email: string
  phone: string
  ratings: { source: string; score: string; url?: string }[]
  trust: string[]
  socials: { name: string; href: string }[]
  isDummy: boolean
}

const fallbackNavigation: SiteNavigation = {
  primary: fallback.primaryNav,
  contact: fallback.contactLink,
  cta: fallback.headerCta,
  footerColumns: fallback.footerColumns,
  legal: [...fallback.company.legal],
}

const fallbackFacts: SiteFacts = {
  name: fallback.company.name,
  description: fallback.company.description,
  tagline: fallback.company.tagline,
  email: fallback.company.email,
  phone: fallback.company.phone,
  ratings: [...fallback.company.ratings],
  trust: [...fallback.company.trust],
  socials: [...fallback.company.socials],
  isDummy: true,
}

/** Use the CMS list when it has items, otherwise the fallback (an editor emptying a list never blanks the site). */
const orFallback = <T,>(list: T[] | undefined, fb: T[]): T[] => (list && list.length ? list : fb)

const readGlobal = async <S extends 'navigation' | 'fact-sheet'>(slug: S) => {
  try {
    const payload = await getPayload({ config })
    return await payload.findGlobal({ slug, depth: 0 })
  } catch (err) {
    console.error(`[cms] could not read global "${slug}", using fallback`, err)
    return null
  }
}

export const getNavigation = unstable_cache(
  async (): Promise<SiteNavigation> => {
    const nav = await readGlobal('navigation')
    if (!nav) return fallbackNavigation
    return {
      primary: orFallback(
        nav.primary?.map((i) => ({ label: i.label, href: i.href, hasMenu: Boolean(i.hasMenu) })),
        fallbackNavigation.primary,
      ),
      contact: nav.contactLink?.label && nav.contactLink?.href ? { label: nav.contactLink.label, href: nav.contactLink.href } : fallbackNavigation.contact,
      cta:
        nav.cta?.label && nav.cta?.href
          ? { label: nav.cta.label, shortLabel: nav.cta.shortLabel || nav.cta.label, href: nav.cta.href }
          : fallbackNavigation.cta,
      footerColumns: orFallback(
        nav.footerColumns?.map((c) => ({
          heading: c.heading,
          links: (c.links ?? []).map((l) => ({ label: l.label, href: l.href, tag: l.tag || undefined })),
        })),
        fallbackNavigation.footerColumns,
      ),
      legal: orFallback(nav.legalLinks?.map((l) => ({ label: l.label, href: l.href })), fallbackNavigation.legal),
    }
  },
  ['site-navigation'],
  { tags: [SITE_TAG] },
)

export const getFactSheet = unstable_cache(
  async (): Promise<SiteFacts> => {
    const f = await readGlobal('fact-sheet')
    if (!f) return fallbackFacts
    return {
      name: f.name || fallbackFacts.name,
      description: f.description || fallbackFacts.description,
      tagline: f.tagline || fallbackFacts.tagline,
      email: f.email || fallbackFacts.email,
      phone: f.phone || '',
      ratings: orFallback(
        f.ratings?.map((r) => ({ source: r.source, score: r.score, url: r.url || undefined })),
        fallbackFacts.ratings,
      ),
      trust: orFallback(f.trustPoints?.map((t) => t.text), fallbackFacts.trust),
      socials: orFallback(f.socials?.map((s) => ({ name: s.platform, href: s.url })), fallbackFacts.socials),
      isDummy: f.isDummy ?? true,
    }
  },
  ['site-fact-sheet'],
  { tags: [SITE_TAG] },
)
