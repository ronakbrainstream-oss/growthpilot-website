import { ArrowUpRight, Clock, Mail, MessageCircle } from 'lucide-react'

import { Breadcrumb } from '@/components/breadcrumb/Breadcrumb'
import { contactHero, fasterOptions, type FasterOption } from '@/content/contact'

import { ContactForm } from './ContactForm'

const icons: Record<FasterOption['icon'], typeof Clock> = { clock: Clock, chat: MessageCircle, mail: Mail }

/** Figma: "<section> Contact — hero + form" (61:4398). Copy, named responder and faster options left; form right. */
export function ContactHero() {
  const h = contactHero
  return (
    <section aria-labelledby="contact-title" className="on-dark bg-ink text-white">
      <div className="container-site hero-fade flex flex-col gap-40 pt-40 pb-64 lg:pb-[112px]">
        <Breadcrumb
          theme="dark"
          items={[
            { label: 'Home', href: '/' },
            { label: 'Contact', href: '/contact' },
          ]}
        />
        <div className="flex flex-col gap-48 xl:flex-row xl:items-start xl:gap-80">
          <div className="flex flex-col gap-[28px] lg:max-w-[600px] xl:min-w-0 xl:flex-[0_1_600px]">
            <p className="type-label text-lime uppercase">{h.label}</p>
            <h1 id="contact-title" className="type-mobile-display lg:type-h2">
              {h.title}
            </h1>
            <p className="type-body-l text-paper-muted">{h.intro}</p>

            <div className="flex items-center gap-16 rounded-md bg-ink2 p-20">
              <span
                aria-hidden="true"
                className="type-ui grid size-56 shrink-0 place-items-center rounded-full bg-lime text-ink"
              >
                {h.responder.initials}
              </span>
              <p className="flex flex-col gap-[2px]">
                <span className="type-ui">{h.responder.line}</span>
                <span className="type-body-s text-paper-muted">{h.responder.role}</span>
              </p>
            </div>

            <div id="book" className="scroll-mt-[120px]">
              <h2 className="type-label pb-12 text-paper-muted uppercase">{h.fasterLabel}</h2>
              <ul className="flex flex-col">
                {fasterOptions.map((o) => {
                  const Icon = icons[o.icon]
                  return (
                    <li key={o.title} className="border-t border-white/20">
                      <a
                        href={o.href}
                        {...(o.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="group flex items-center gap-16 py-16"
                      >
                        <span className="grid size-40 shrink-0 place-items-center rounded-sm bg-ink2 text-lime">
                          <Icon aria-hidden="true" size={20} strokeWidth={2} />
                        </span>
                        <span className="flex flex-1 flex-col gap-[2px]">
                          <span className="type-ui underline-offset-4 group-hover:underline">{o.title}</span>
                          <span className="type-body-s text-paper-muted">{o.text}</span>
                        </span>
                        <ArrowUpRight
                          aria-hidden="true"
                          size={18}
                          strokeWidth={2}
                          className="shrink-0 transition-transform duration-[var(--duration-fast)] group-hover:-translate-y-2 group-hover:translate-x-2"
                        />
                        {o.external && <span className="sr-only">(opens in a new tab)</span>}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  )
}
