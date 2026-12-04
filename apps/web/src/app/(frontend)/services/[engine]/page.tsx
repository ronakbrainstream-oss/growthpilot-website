import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { AnswerBlock } from '@/components/aeo/AnswerBlock'
import { Compare } from '@/components/engine/Compare'
import { EngineFaq } from '@/components/engine/EngineFaq'
import { EngineHero } from '@/components/engine/EngineHero'
import { FirstNinetyDays } from '@/components/engine/FirstNinetyDays'
import { OtherEngines } from '@/components/engine/OtherEngines'
import { Results } from '@/components/engine/Results'
import { ServiceTable } from '@/components/engine/ServiceTable'
import { Signature } from '@/components/engine/Signature'
import { Standards } from '@/components/engine/Standards'
import { revealDelay } from '@/components/motion/reveal'
import { PlatformsRow } from '@/components/platforms/PlatformsRow'
import { JsonLd } from '@/components/seo/JsonLd'
import { engineHubMeta, engineHubs } from '@/content/engine-hubs'
import { engineHref, engines, serviceHref, type EngineKey } from '@/content/service-catalogue'
import { absoluteUrl } from '@/lib/site'
import { orgRef, pageMetadata } from '@/lib/seo'

type Props = { params: Promise<{ engine: string }> }

// Only the four engines exist; anything else is a 404.
export const dynamicParams = false

export function generateStaticParams() {
  return engines.map((e) => ({ engine: e.key }))
}

const findEngine = (key: string) => engines.find((e) => e.key === key)

/** Short engine promise for the <title> tag (page part ≤ 43 characters); the full summary stays on the share card. */
const engineTitle: Record<EngineKey, string> = {
  build: 'Websites, apps and software',
  grow: 'Ads, SEO and content marketing',
  automate: 'AI agents and workflow automation',
  scale: 'Cloud, data and security',
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const engine = findEngine((await params).engine)
  if (!engine) return {}
  const hub = engineHubs[engine.key]
  return pageMetadata({
    // Engine name in the title tag; the H1 is the promise (dev note 07).
    title: `${engine.name}: ${engineTitle[engine.key]}`,
    cardTitle: `${engine.name}: ${engine.summary}`,
    kicker: 'Services',
    description: hub.shortAnswer.answer,
    path: engineHref(engine.key),
  })
}

/** Engine hub — Figma template 70:8098 (shown with Automate), one page per engine. */
export default async function EngineHubPage({ params }: Props) {
  const engine = findEngine((await params).engine)
  if (!engine) notFound()
  const hub = engineHubs[engine.key as EngineKey]

  return (
    <>
      <EngineHero engine={engine} hub={hub} />
      <section aria-labelledby="short-answer" className="bg-paper">
        <div className="container-site flex flex-col gap-32 py-64">
          <AnswerBlock {...hub.shortAnswer} {...engineHubMeta} />
          <PlatformsRow style={revealDelay(1)} />
        </div>
      </section>
      <Compare compare={hub.compare} />
      <ServiceTable engine={engine} services={hub.services} />
      <Signature signature={hub.signature} />
      <Results results={hub.results} />
      <Standards standards={hub.standards} />
      <FirstNinetyDays path={hub.path} />
      <EngineFaq faq={hub.faq} />
      <OtherEngines engine={engine} hub={hub} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: `${engine.name} — ${hub.label.split('·').pop()?.trim()}`,
          description: hub.intro,
          url: absoluteUrl(engineHref(engine.key)),
          provider: orgRef,
          areaServed: ['IN', 'AE', 'GB'],
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: `${engine.name} services`,
            itemListElement: engine.services.map((s, i) => ({
              '@type': 'Offer',
              position: i + 1,
              itemOffered: { '@type': 'Service', name: s.name, url: absoluteUrl(serviceHref(engine.key, s.slug)) },
            })),
          },
        }}
      />
    </>
  )
}
