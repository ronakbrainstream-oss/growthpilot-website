import type { Metadata } from 'next'

import { AnswerBlock } from '@/components/aeo/AnswerBlock'
import { Consultation } from '@/components/home/Consultation'
import { EngineSystem } from '@/components/home/EngineSystem'
import { Faq } from '@/components/home/Faq'
import { Hero } from '@/components/home/Hero'
import { PainPoints } from '@/components/home/PainPoints'
import { Review } from '@/components/home/Review'
import { TrustedBy } from '@/components/home/TrustedBy'
import { WaysToWork } from '@/components/home/WaysToWork'
import { WhyUs } from '@/components/home/WhyUs'
import { WorkProof } from '@/components/home/WorkProof'
import { shortAnswer } from '@/content/home'
import { pageMetadata } from '@/lib/seo'
import { pageKeywords } from '@/content/seo-keywords'

export const metadata: Metadata = pageMetadata({
  title: pageKeywords['/'].title,
  absoluteTitle: true,
  cardTitle: 'Websites, marketing and AI automation for growing businesses',
  kicker: 'One senior team',
  description: pageKeywords['/'].description!,
  path: '/',
})

/** Home — Figma "Home — Desktop 1440 (MAIN)" (17:2130). Section order matches the design. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustedBy />
      <section aria-labelledby="short-answer" className="bg-white">
        <div className="container-site py-64">
          <AnswerBlock {...shortAnswer} />
        </div>
      </section>
      <PainPoints />
      <EngineSystem />
      <WorkProof />
      <Review />
      <WhyUs />
      <WaysToWork />
      <Faq />
      <Consultation />
    </>
  )
}
