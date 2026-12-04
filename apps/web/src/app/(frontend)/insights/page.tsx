import type { Metadata } from 'next'

import { InsightsHero } from '@/components/insights/InsightsHero'
import { Latest, MostRead, Playbooks } from '@/components/insights/InsightsSections'
import { JsonLd } from '@/components/seo/JsonLd'
import { articleHref } from '@/content/insights'
import { getArticles } from '@/lib/content'
import { absoluteUrl } from '@/lib/site'
import { orgRef, pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: "Insights: notes from systems we've shipped",
  kicker: 'Insights',
  description:
    'Articles, guides and cost teardowns on AI agents, growth, software and cloud, each reviewed by an engineer who built the thing.',
  path: '/insights',
})

/** Insights listing — Figma "Insights listing — Desktop 1440 (/insights)". */
export default async function InsightsPage() {
  const articles = await getArticles()
  return (
    <>
      <InsightsHero featured={articles[0]} />
      <Latest articles={articles} />
      <Playbooks />
      <MostRead articles={articles} />
      {/* BreadcrumbList from the hero. Dev note 05: Blog + ItemList. */}
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Blog',
          name: 'growthpilot.ai Insights',
          url: absoluteUrl('/insights'),
          publisher: orgRef,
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
