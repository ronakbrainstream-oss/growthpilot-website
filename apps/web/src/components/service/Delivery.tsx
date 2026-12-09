import { Rocket, Search, Settings, TrendingUp, type LucideIcon } from 'lucide-react'

import { revealDelay } from '@/components/motion/reveal'
import { SectionHead } from '@/components/section/SectionHead'
import type { ChatProof, ServiceDetail, StepIcon } from '@/content/service-details'

const stepIcons: Record<StepIcon, LucideIcon> = { search: Search, settings: Settings, rocket: Rocket, trending: TrendingUp }

/**
 * Figma: "<section> How we deliver (process)" (26:4250) — timeline strip with a "You sign off" point per step,
 * then "Live conversation — annotated (product evidence)" with the chat proof card (only when the service has one).
 */
export function Delivery({ process }: { process: ServiceDetail['process'] }) {
  return (
    <section id="delivery" aria-labelledby="deliver-title" className="scroll-mt-[100px] bg-paper text-ink">
      <div className="container-site flex flex-col gap-48 py-96 lg:py-[112px]">
        <SectionHead
          id="deliver-title"
          eyebrow="03 — How we deliver"
          title={process.title}
          titleWidth={820}
          aside={<p className="type-body text-muted">{process.intro}</p>}
        />

        <ol data-reveal className="on-dark grid gap-24 rounded-md bg-ink2 px-32 py-[28px] text-paper md:grid-cols-2 lg:flex lg:gap-12">
          {process.steps.map((s, i) => {
            const Icon = stepIcons[s.icon]
            return (
              <li key={s.title} className="flex gap-12 lg:flex-1">
                <div className="flex flex-1 flex-col items-start gap-8">
                  <span
                    className={`type-label rounded-pill px-[10px] py-4 ${i === 0 ? 'bg-lime text-ink' : 'border border-paper'}`}
                  >
                    {s.when}
                  </span>
                  <h3 className="type-title flex items-center gap-8">
                    <Icon aria-hidden="true" size={20} strokeWidth={2} className="text-lime" />
                    {s.title}
                  </h3>
                  <p className="type-body-s text-paper-muted">{s.text}</p>
                  <p className="mt-auto flex w-full flex-col gap-[2px] rounded-sm border border-white px-12 py-8">
                    <span className="type-label text-lime">You sign off</span>
                    <span className="type-body-s text-white">{s.signOff}</span>
                  </p>
                </div>
                {i < process.steps.length - 1 && (
                  <span aria-hidden="true" className="type-title hidden text-lime lg:block">
                    →
                  </span>
                )}
              </li>
            )
          })}
        </ol>

        {process.proof && <LiveConversation proof={process.proof} />}
      </div>
    </section>
  )
}

/** Figma: "Live conversation — annotated" + "Hero proof card (Type: Chat — swap per service)". */
function LiveConversation({ proof }: { proof: ChatProof }) {
  return (
    <div
      data-reveal
      className="on-dark grid items-center gap-40 rounded-md bg-ink p-24 text-white lg:grid-cols-[minmax(320px,1fr)_minmax(0,480px)] lg:gap-64 lg:p-48"
    >
      <div className="flex flex-col">
        <p className="type-label text-lime">{proof.eyebrow}</p>
        <h3 className="type-h3 mt-8 mb-32">{proof.title}</h3>
        <ol>
          {proof.callouts.map((c, i) => (
            <li key={c.title} className="flex gap-20 border-t border-white py-20">
              <span className="type-label pt-8 text-lime">{String(i + 1).padStart(2, '0')}</span>
              <span className="flex flex-col gap-4">
                <span className="type-title">{c.title}</span>
                <span className="type-body text-paper-muted">{c.text}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>

      <figure
        aria-label="Example WhatsApp conversation with the AI agent"
        className="overflow-hidden rounded-lg border border-white bg-ink2"
      >
        <div className="flex items-center gap-12 border-b border-white px-20 py-16">
          <span aria-hidden="true" className="type-ui grid size-40 place-items-center rounded-full bg-lime text-ink">
            AI
          </span>
          <span className="flex flex-col gap-[2px]">
            <span className="type-ui">{proof.header.name}</span>
            <span className="type-body-s flex items-center gap-[6px] text-paper-muted">
              <span aria-hidden="true" className="size-8 rounded-full bg-lime" />
              {proof.header.status}
            </span>
          </span>
        </div>
        <ol className="flex flex-col gap-12 p-20">
          {proof.messages.map((m, i) => (
            <li
              key={i}
              data-reveal
              style={revealDelay(i + 1)}
              className={`flex ${m.from === 'agent' ? 'justify-end' : 'justify-start'}`}
            >
              <p
                className={`flex max-w-[328px] flex-col gap-4 px-[14px] py-[10px] text-ink ${
                  m.from === 'agent'
                    ? 'rounded-t-md rounded-bl-md rounded-br-xs bg-lime'
                    : 'rounded-t-md rounded-br-md rounded-bl-xs bg-paper'
                }`}
              >
                <span className="sr-only">{m.from === 'agent' ? 'Agent: ' : 'Customer: '}</span>
                <span className="type-body-s">{m.text}</span>
                <span className="type-label normal-case">{m.meta}</span>
              </p>
            </li>
          ))}
        </ol>
        <ul aria-label="Actions taken" className="flex flex-wrap gap-8 border-t border-white px-20 pt-[14px] pb-[18px]">
          {proof.events.map((e) => (
            <li key={e} className="type-label rounded-pill border border-white px-12 py-[6px] normal-case">
              <span aria-hidden="true">✓ </span>
              {e}
            </li>
          ))}
        </ul>
        <figcaption className="sr-only">Illustrative example based on a client project.</figcaption>
      </figure>
    </div>
  )
}
