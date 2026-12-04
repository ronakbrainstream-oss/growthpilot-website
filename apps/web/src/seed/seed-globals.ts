/**
 * Seeds the "Navigation" and "Fact sheet" globals from src/content/navigation.ts.
 * Safe to re-run: a global that already has content is left alone unless you pass --force.
 *
 *   npm run seed            # fill empty globals only
 *   npm run seed:force      # overwrite with the defaults (sets SEED_FORCE=1; `payload run` drops extra CLI args)
 */
import { getPayload } from 'payload'
import config from '@payload-config'

import { company, contactLink, footerColumns, headerCta, primaryNav } from '../content/navigation'

const force = process.env.SEED_FORCE === '1' || process.argv.includes('--force')
const payload = await getPayload({ config })
const context = { disableRevalidate: true }

const nav = await payload.findGlobal({ slug: 'navigation', depth: 0 })
if (force || !nav.primary?.length) {
  await payload.updateGlobal({
    slug: 'navigation',
    context,
    data: {
      primary: primaryNav.map((i) => ({ label: i.label, href: i.href, hasMenu: Boolean(i.hasMenu) })),
      contactLink,
      cta: headerCta,
      footerColumns: footerColumns.map((c) => ({
        heading: c.heading,
        links: c.links.map((l) => ({ label: l.label, href: l.href, tag: l.tag })),
      })),
      legalLinks: company.legal.map((l) => ({ label: l.label, href: l.href })),
    },
  })
  payload.logger.info('Seeded global: navigation')
} else {
  payload.logger.info('Skipped global: navigation (already has content, use --force to overwrite)')
}

const facts = await payload.findGlobal({ slug: 'fact-sheet', depth: 0 })
if (force || !facts.email) {
  await payload.updateGlobal({
    slug: 'fact-sheet',
    context,
    data: {
      isDummy: true,
      name: company.name,
      description: company.description,
      tagline: company.tagline,
      markets: ['India', 'United Arab Emirates', 'United Kingdom'].map((market) => ({ market })),
      email: company.email,
      phone: company.phone,
      replyTime: 'Within one business day',
      socials: company.socials.map((s) => ({ platform: s.name, url: s.href })),
      ratings: company.ratings.map((r) => ({ source: r.source, score: r.score })),
      trustPoints: company.trust.map((text) => ({ text })),
      freeAiPlan: 'One page, with a price, within 48 hours',
      scopeAfterCall: 'Written scope + price within 5 business days',
    },
  })
  payload.logger.info('Seeded global: fact-sheet (DUMMY values — replace before launch)')
} else {
  payload.logger.info('Skipped global: fact-sheet (already has content, use --force to overwrite)')
}

process.exit(0)
