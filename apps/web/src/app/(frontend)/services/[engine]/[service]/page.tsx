import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { Consultation } from '@/components/home/Consultation'
import { TrustedBy } from '@/components/home/TrustedBy'
import { JsonLd } from '@/components/seo/JsonLd'
import { CaseResults } from '@/components/service/CaseResults'
import { Deliverables } from '@/components/service/Deliverables'
import { Delivery } from '@/components/service/Delivery'
import { Engagements } from '@/components/service/Engagements'
import { FitCheck } from '@/components/service/FitCheck'
import { RelatedServices } from '@/components/service/RelatedServices'
import { ReviewCards } from '@/components/service/ReviewCards'
import { ServiceFaq } from '@/components/service/ServiceFaq'
import { ServiceHero } from '@/components/service/ServiceHero'
import { TechStack } from '@/components/service/TechStack'
import { UseCases } from '@/components/service/UseCases'
import { WhyCompare } from '@/components/service/WhyCompare'
import { serviceHref, type EngineKey } from '@/content/service-catalogue'
import { SERVICES_WITH_PROOF } from '@/content/service-details'
import { getCatalogue, getServiceDetail } from '@/lib/services'
import { absoluteUrl } from '@/lib/site'
import { orgRef, pageMetadata } from '@/lib/seo'
import { pageKeywords } from '@/content/seo-keywords'

type Props = { params: Promise<{ engine: string; service: string }> }

// Services published in the CMS after the build render on first visit; anything not in the catalogue is a 404.
export const dynamicParams = true

export async function generateStaticParams() {
  return (await getCatalogue()).flatMap((e) => e.services.map((s) => ({ engine: e.key, service: s.slug })))
}

async function find(engineKey: string, slug: string) {
  const engines = await getCatalogue()
  const engine = engines.find((e) => e.key === engineKey)
  const service = engine?.services.find((s) => s.slug === slug)
  const found = engine && service ? await getServiceDetail(engine.key as EngineKey, service.slug) : undefined
  return engine && service && found ? { engines, engine, service, ...found } : null
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { engine: e, service: s } = await params
  const found = await find(e, s)
  if (!found) return {}
  const { engine, service, detail, seo } = found
  const kw = pageKeywords[serviceHref(engine.key, service.slug)]
  return pageMetadata({
    // Service name first in the title tag; the H1 is the promise.
    title: seo.title ?? kw?.title ?? `${service.name} | ${engine.name}`,
    cardTitle: service.name,
    kicker: `Service · ${engine.name}`,
    description:
      seo.description ?? kw?.description ?? (detail.quickAnswer.answer.length > 155 ? detail.intro : detail.quickAnswer.answer),
    path: serviceHref(engine.key, service.slug),
  })
}

/** Service detail — Figma template 04 (26:4053, shown with AI agent development), one page per service (36). */
export default async function ServiceDetailPage({ params }: Props) {
  const { engine: e, service: s } = await params
  const found = await find(e, s)
  if (!found) notFound()
  const { engines, engine, service, detail } = found
  const url = absoluteUrl(serviceHref(engine.key, service.slug))
  const trending = Boolean(service.trending)
  // Case cards, result chips, reviews and the rating line only where real proof exists.
  const proof = SERVICES_WITH_PROOF.has(`${engine.key}/${service.slug}`)

  return (
    <>
      <ServiceHero engine={engine} service={service} detail={detail} trending={trending} />
      <TrustedBy />
      <Deliverables detail={detail} />
      <UseCases useCases={detail.useCases} showResults={proof} />
      <Delivery process={detail.process} />
      <CaseResults results={detail.results} showCases={proof} />
      <WhyCompare showRating={proof} />
      {proof && <ReviewCards title={detail.reviewsTitle} />}
      <TechStack stack={detail.stack} />
      <Engagements cost={detail.cost} />
      <FitCheck fit={detail.fit} />
      <ServiceFaq faq={detail.faq} />
      <RelatedServices related={detail.related} />
      <Consultation eyebrow="11 — Free consultation" sourcePage={serviceHref(engine.key, service.slug)} />
      {/* BreadcrumbList comes from <Breadcrumb> in the hero; FAQPage from <ServiceFaq>. No Review/AggregateRating (self-serving). */}
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: service.name,
          serviceType: service.name,
          description: detail.quickAnswer.answer,
          url,
          category: `${engine.name} — ${detail.category}`,
          provider: orgRef,
          areaServed: ['IN', 'AE', 'GB'],
          isRelatedTo: detail.related.services.map((r) => ({
            '@type': 'Service',
            name: engines.find((x) => x.key === r.engine)?.services.find((x) => x.slug === r.slug)?.name,
            url: absoluteUrl(serviceHref(r.engine, r.slug)),
          })),
        }}
      />
    </>
  )
}
