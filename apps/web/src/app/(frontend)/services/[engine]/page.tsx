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
import { engineHubMeta } from '@/content/engine-hubs'
import { engineHref, serviceHref, type EngineKey } from '@/content/service-catalogue'
import { getCatalogue, getEngineHub } from '@/lib/services'
import { absoluteUrl } from '@/lib/site'
import { orgRef, pageMetadata } from '@/lib/seo'
import { pageKeywords } from '@/content/seo-keywords'

type Props = { params: Promise<{ engine: string }> }

// Only the four engines exist; anything else is a 404.
export const dynamicParams = false

export async function generateStaticParams() {
  return (await getCatalogue()).map((e) => ({ engine: e.key }))
}

async function findEngine(key: string) {
  const engine = (await getCatalogue()).find((e) => e.key === key)
  const found = engine ? await getEngineHub(engine.key as EngineKey) : undefined
  return engine && found ? { engine, ...found } : null
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = await findEngine((await params).engine)
  if (!found) return {}
  const { engine, hub, seo } = found
  return pageMetadata({
    // Engine name in the title tag; the H1 is the promise (dev note 07).
    title: seo.title ?? pageKeywords[engineHref(engine.key)].title,
    cardTitle: `${engine.name}: ${engine.summary}`,
    kicker: 'Services',
    description: seo.description ?? pageKeywords[engineHref(engine.key)].description ?? hub.shortAnswer.answer,
    path: engineHref(engine.key),
  })
}

/** Engine hub — Figma template 70:8098 (shown with Automate), one page per engine. */
export default async function EngineHubPage({ params }: Props) {
  const found = await findEngine((await params).engine)
  if (!found) notFound()
  const { engine, hub } = found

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
