import type { Metadata } from 'next'

import { absoluteUrl, siteUrl } from '@/lib/site'

export const SITE_NAME = 'growthpilot.ai'

/** One Organization and one WebSite node, declared once in the layout; every other schema refers to them by @id. */
export const ORG_ID = `${siteUrl}/#organization`
export const WEBSITE_ID = `${siteUrl}/#website`
export const orgRef = { '@id': ORG_ID }

/**
 * Meta description ≤ max characters: whole sentences while they fit; if that leaves under 70 characters, the text
 * cut at a word boundary with an ellipsis instead. Google shows about 155 characters.
 */
export function metaDescription(text: string, max = 155) {
  const clean = text.replace(/\s+/g, ' ').trim()
  if (clean.length <= max) return clean
  const sentences = clean.match(/[^.!?]+[.!?]+(\s|$)/g) ?? [clean]
  let out = ''
  for (const s of sentences) {
    if ((out + s).trim().length > max) break
    out += s
  }
  if (out.trim().length >= 70) return out.trim()
  return clean.slice(0, max - 1).replace(/\s+\S*$/, '').replace(/[,;:—–-]$/, '') + '…'
}

/** Branded share card (src/app/og/route.tsx). Title and kicker are public page text, nothing personal. */
export const ogImagePath = (title: string, kicker?: string) =>
  `/og?${new URLSearchParams({ title, ...(kicker ? { kicker } : {}) }).toString()}`

type PageMetaInput = {
  /** Page part of the title; the layout adds " | growthpilot.ai". Keep it ≤ 43 characters (≤ 60 in total). */
  title: string
  /** Use the title as-is, without the site suffix (Home). */
  absoluteTitle?: boolean
  description: string
  path: string
  /** Small label above the title on the share card, e.g. "Service · Automate". */
  kicker?: string
  /** Title on the share card when it should differ from the <title> (e.g. the full article headline). */
  cardTitle?: string
  type?: 'website' | 'article'
  publishedTime?: string
  modifiedTime?: string
  noindex?: boolean
}

/** Title, description, canonical, Open Graph and Twitter card for one page — the same pattern on every template. */
export function pageMetadata(p: PageMetaInput): Metadata {
  const fullTitle = p.absoluteTitle ? p.title : `${p.title} | ${SITE_NAME}`
  const description = metaDescription(p.description)
  const image = { url: ogImagePath(p.cardTitle ?? p.title, p.kicker), width: 1200, height: 630, alt: fullTitle }
  return {
    title: p.absoluteTitle ? { absolute: p.title } : p.title,
    description,
    alternates: { canonical: p.path },
    ...(p.noindex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      type: p.type ?? 'website',
      url: absoluteUrl(p.path),
      siteName: SITE_NAME,
      locale: 'en',
      title: fullTitle,
      description,
      images: [image],
      ...(p.type === 'article' ? { publishedTime: p.publishedTime, modifiedTime: p.modifiedTime } : {}),
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images: [image.url] },
  }
}
