import type { Metadata } from 'next'

import { InsightsHero } from '@/components/insights/InsightsHero'
import { Latest, MostRead, Playbooks } from '@/components/insights/InsightsSections'
import { JsonLd } from '@/components/seo/JsonLd'
import { articleHref, articles } from '@/content/insights'
import { absoluteUrl } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Insights — field notes from systems we have shipped',
  description:
    'Articles, guides and cost teardowns on AI agents, growth, software and cloud — each reviewed by an engineer who built the thing. Free playbooks, no email needed.',
  alternates: { canonical: '/insights' },
}

/** Insights listing — Figma "Insights listing — Desktop 1440 (/insights)". */
export default function InsightsPage() {
  return (
    <>
      <InsightsHero />
      <Latest />
      <Playbooks />
      <MostRead />
      {/* BreadcrumbList from the hero. Dev note 05: Blog + ItemList. */}
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Blog',
          name: 'growthpilot.ai Insights',
          url: absoluteUrl('/insights'),
          publisher: { '@type': 'Organization', name: 'growthpilot.ai', url: absoluteUrl('/') },
          blogPost: articles.map((a) => ({
            '@type': 'BlogPosting',
            headline: a.title,
            url: absoluteUrl(articleHref(a.slug)),
            datePublished: a.published.iso,
            author: { '@type': 'Person', name: a.author.name },
          })),
        }}
      />
    </>
  )
}
