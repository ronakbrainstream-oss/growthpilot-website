import { revealDelay } from '@/components/motion/reveal'
import { PlatformsRow } from '@/components/platforms/PlatformsRow'
import { serviceDetailMeta } from '@/content/service-details'

import { AnswerBlock } from './AnswerBlock'

export type ShortAnswer = { question: string; answer: string; facts: { label: string; value: string }[] }

/**
 * Figma: "<section> Short answer (AEO · FAQPage/QAPage-ready)" — white band with the shared AEO answer block,
 * optionally followed by the "Platforms we build on" row (Dedicated teams, Solution detail).
 */
export function ShortAnswerSection({ answer, platforms = false }: { answer: ShortAnswer; platforms?: boolean }) {
  return (
    <section aria-labelledby="short-answer" className="bg-white">
      <div className="container-site flex flex-col gap-32 py-64">
        <AnswerBlock {...answer} {...serviceDetailMeta} />
        {platforms && <PlatformsRow style={revealDelay(1)} />}
      </div>
    </section>
  )
}
