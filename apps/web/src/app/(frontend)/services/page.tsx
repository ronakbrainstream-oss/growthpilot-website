import type { Metadata } from 'next'

import { AnswerBlock } from '@/components/aeo/AnswerBlock'
import { revealDelay } from '@/components/motion/reveal'
import { PlatformsRow } from '@/components/platforms/PlatformsRow'
import { Engines } from '@/components/services/Engines'
import { Mapper } from '@/components/services/Mapper'
import { Models } from '@/components/services/Models'
import { Process } from '@/components/services/Process'
import { ServicesCta } from '@/components/services/ServicesCta'
import { ServicesFaq } from '@/components/services/ServicesFaq'
import { ServicesHero } from '@/components/services/ServicesHero'
import { shortAnswer } from '@/content/services-page'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Services — build, grow, automate and scale',
  kicker: 'Services',
  description:
    '36 services in four engines: websites and software, SEO and ads, AI agents and automation, cloud and data. One accountable team for growing businesses.',
  path: '/services',
})

/** Services overview — Figma "Services overview — Desktop 1440 (/services)" (69:4256). Section order matches the design. */
export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <section aria-labelledby="short-answer" className="bg-white">
        <div className="container-site flex flex-col gap-32 py-64">
          <AnswerBlock {...shortAnswer} />
          <PlatformsRow style={revealDelay(1)} />
        </div>
      </section>
      <Engines />
      <Mapper />
      <Models />
      <Process />
      <ServicesFaq />
      <ServicesCta />
    </>
  )
}
