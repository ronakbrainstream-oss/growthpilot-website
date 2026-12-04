import { Bot, CodeXml, FileChartColumn, ShieldCheck, type LucideIcon } from 'lucide-react'

import { ConsultationForm } from '@/components/forms/ConsultationForm'
import { TextLink } from '@/components/link/TextLink'
import { Eyebrow } from '@/components/section/Eyebrow'
import { revealDelay } from '@/components/motion/reveal'
import { consultation } from '@/content/home'

const trustIcons: Record<(typeof consultation.trust)[number]['icon'], LucideIcon> = {
  nda: FileChartColumn,
  code: CodeXml,
  bot: Bot,
  shield: ShieldCheck,
}

/**
 * Figma: "<section> Free consultation — contact form (final CTA)" (17:2363). Also the final section of
 * Service detail (26:4551), which only changes the eyebrow number; `sourcePage` is stored on the lead.
 */
export function Consultation({ eyebrow, sourcePage = '/' }: { eyebrow?: string; sourcePage?: string } = {}) {
  const c = consultation
  return (
    <section
      id="consultation"
      aria-labelledby="consultation-title"
      className="on-dark scroll-mt-[96px] bg-ink text-paper"
    >
      <div className="container-site flex flex-col gap-48 py-72 lg:flex-row lg:items-center lg:gap-64">
        <div data-reveal className="flex flex-col gap-[28px] lg:flex-1">
          <Eyebrow tone="lime">{eyebrow ?? c.eyebrow}</Eyebrow>
          <h2
            id="consultation-title"
            className="type-mobile-display lg:text-[64px] lg:leading-[1.02]"
          >
            {c.title}
          </h2>
          <p className="type-body-l text-paper-muted">{c.intro}</p>

          <div className="flex flex-col gap-16">
            <h3 className="type-label text-paper-muted">{c.nextLabel}</h3>
            <ol>
              {c.steps.map((s, i) => (
                <li
                  key={s.title}
                  className={`flex items-center gap-16 py-[14px] ${i < c.steps.length - 1 ? 'border-b border-paper' : ''}`}
                >
                  <span
                    aria-hidden="true"
                    className={`type-ui grid size-36 shrink-0 place-items-center rounded-full ${
                      i === 0 ? 'bg-lime text-ink' : 'border border-paper'
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span className="flex flex-col gap-[2px]">
                    <span className="type-ui">{s.title}</span>
                    <span className="type-body-s text-paper-muted">{s.text}</span>
                  </span>
                </li>
              ))}
            </ol>
            <ul className="grid gap-16 pt-8 sm:grid-cols-2" aria-label="How we protect your work">
              {c.trust.map((t) => {
                const Icon = trustIcons[t.icon]
                return (
                  <li key={t.text} className="type-body-s flex items-center gap-12 text-white">
                    <span className="grid size-36 shrink-0 place-items-center rounded-[10px] bg-ink2">
                      <Icon aria-hidden="true" size={20} strokeWidth={2} className="text-lime" />
                    </span>
                    {t.text}
                  </li>
                )
              })}
            </ul>
            <p className="type-body-s text-paper-muted">
              {c.trustLine.map((t) => (
                <span key={t} className="mr-16">
                  <span aria-hidden="true">✓ </span>
                  {t}
                </span>
              ))}
            </p>
          </div>

          <p className="flex flex-wrap items-center gap-[10px]">
            <span className="type-ui">{c.callAlternative.lead}</span>
            <TextLink href={c.callAlternative.href} tone="dark">
              {c.callAlternative.label}
            </TextLink>
          </p>
        </div>

        <div data-reveal style={revealDelay(1)}>
          <ConsultationForm sourcePage={sourcePage} />
        </div>
      </div>
    </section>
  )
}
