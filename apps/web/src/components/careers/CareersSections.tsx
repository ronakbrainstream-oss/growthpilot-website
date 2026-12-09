import { ArrowRight, Check } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { Suspense } from 'react'

import { Breadcrumb } from '@/components/breadcrumb/Breadcrumb'
import { Button } from '@/components/button/Button'
import { revealDelay } from '@/components/motion/reveal'
import { Eyebrow } from '@/components/section/Eyebrow'
import { SectionHead } from '@/components/section/SectionHead'
import { careers as aboutCareers } from '@/content/about'
import { email, hero, perks, process, roles } from '@/content/careers'
import { ApplicationForm } from './ApplicationForm'

/** Careers hero — no Figma design; About-hero layout with the careers photo and a three-fact strip. */
export function CareersHero() {
  return (
    <section aria-labelledby="careers-title" className="on-dark bg-ink text-white">
      <div className="container-site hero-fade flex flex-col gap-48 pt-40 pb-96">
        <Breadcrumb
          theme="dark"
          items={[
            { label: 'Home', href: '/' },
            { label: 'Company', href: '/about' },
            { label: 'Careers', href: '/careers' },
          ]}
        />
        <div className="grid items-center gap-40 lg:grid-cols-[minmax(320px,1fr)_minmax(0,600px)] lg:gap-64">
          <div className="flex flex-col gap-24">
            <Eyebrow tone="lime">{hero.eyebrow}</Eyebrow>
            <h1 id="careers-title" className="type-mobile-display lg:type-h2">
              {hero.title}
            </h1>
            <p className="type-body-l text-paper-muted">{hero.intro}</p>
            <div className="flex flex-wrap items-center gap-16">
              <Button href="#roles" variant="lime">
                See open roles
              </Button>
              <Button href="#apply" variant="ghostOnDark">
                Apply now
              </Button>
            </div>
          </div>
          <Image
            src={aboutCareers.image.src}
            alt={aboutCareers.image.alt}
            width={aboutCareers.image.width}
            height={aboutCareers.image.height}
            sizes="(min-width: 1024px) 600px, 100vw"
            priority
            className="aspect-[600/420] w-full rounded-md object-cover"
          />
        </div>
        <dl aria-label="Working at growthpilot.ai" className="grid gap-y-24 border-t border-white pt-[28px] sm:grid-cols-3">
          {hero.facts.map((f, i) => (
            <div key={f.label} className={`flex flex-col-reverse gap-[6px] pr-24 ${i > 0 ? 'sm:border-l sm:border-white sm:pl-24' : ''}`}>
              <dt className="type-body-s text-paper-muted">{f.label}</dt>
              <dd className="type-mobile-h2 lg:type-h2 m-0 text-lime">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export function Perks() {
  return (
    <section aria-labelledby="perks-title" className="bg-paper text-ink">
      <div className="container-site flex flex-col gap-48 py-96 lg:gap-64 lg:py-[112px]">
        <SectionHead id="perks-title" eyebrow={perks.eyebrow} eyebrowTone="ember" title={perks.title} />
        <ul className="grid gap-16 md:grid-cols-2 lg:grid-cols-3">
          {perks.items.map((p, i) => (
            <li key={p.title} data-reveal style={revealDelay(i)} className="flex flex-col gap-12 rounded-md bg-white p-24 lg:p-32">
              <span aria-hidden="true" className="grid size-40 place-items-center rounded-full bg-lime">
                <Check size={18} strokeWidth={2.5} />
              </span>
              <h3 className="type-title">{p.title}</h3>
              <p className="type-body text-muted">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** Open roles. "Apply" pre-selects the role in the form (?role=<slug>#apply). */
export function OpenRoles() {
  return (
    <section id="roles" aria-labelledby="roles-title" className="scroll-mt-[100px] bg-white text-ink">
      <div className="container-site flex flex-col gap-48 py-96 lg:gap-64 lg:py-[112px]">
        <SectionHead
          id="roles-title"
          eyebrow="Open roles"
          eyebrowTone="ember"
          title={roles.length ? `${roles.length} roles open now.` : 'No open roles right now.'}
          aside={
            <p className="type-body text-muted">
              Don’t see your role? Send a general application — we keep strong profiles on file and write when something opens.
            </p>
          }
        />
        {roles.length > 0 && (
          <ul className="flex flex-col border-t border-ink">
            {roles.map((r, i) => (
              <li key={r.slug} data-reveal style={revealDelay(i)} className="border-b border-ink">
                <Link
                  href={`/careers?role=${r.slug}#apply`}
                  scroll={false}
                  className="group grid gap-12 py-24 transition-colors duration-[var(--duration-fast)] hover:bg-paper lg:grid-cols-[minmax(0,1fr)_200px_220px_auto] lg:items-center lg:gap-32 lg:px-16"
                >
                  <span className="flex flex-col gap-4">
                    <span className="type-title">{r.title}</span>
                    <span className="type-body-s text-muted">{r.summary}</span>
                  </span>
                  <span className="type-body-s flex flex-wrap gap-8 lg:flex-col lg:gap-4">
                    <span className="type-label text-ember-text">{r.team}</span>
                    <span className="text-muted">{r.type}</span>
                  </span>
                  <span className="type-body-s">{r.location}</span>
                  <span className="type-ui inline-flex items-center gap-8">
                    Apply
                    <span className="sr-only"> for {r.title}</span>
                    <span
                      aria-hidden="true"
                      className="grid size-36 place-items-center rounded-full bg-ink text-lime transition-transform group-hover:translate-x-4"
                    >
                      <ArrowRight size={16} strokeWidth={2.25} />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

export function HiringProcess() {
  return (
    <section aria-labelledby="process-title" className="bg-paper text-ink">
      <div className="container-site flex flex-col gap-48 py-96 lg:gap-64 lg:py-[112px]">
        <SectionHead id="process-title" eyebrow={process.eyebrow} eyebrowTone="ember" title={process.title} />
        <ol className="grid gap-16 md:grid-cols-2 lg:grid-cols-4">
          {process.steps.map((s, i) => (
            <li key={s.title} data-reveal style={revealDelay(i)} className="flex flex-col gap-12 border-t border-ink pt-24">
              <span className="type-label text-ember-text">Step {String(i + 1).padStart(2, '0')}</span>
              <h3 className="type-title">{s.title}</h3>
              <p className="type-body text-muted">{s.text}</p>
              <p className="type-body-s mt-auto font-medium">{s.time}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/** Application form on dark, Contact-page style: promise and email left, form right. */
export function Apply() {
  return (
    <section id="apply" aria-labelledby="apply-title" className="on-dark scroll-mt-[100px] bg-ink text-white">
      <div className="container-site grid gap-48 py-96 lg:grid-cols-[minmax(0,1fr)_minmax(0,664px)] lg:gap-80 lg:py-[128px]">
        <div data-reveal className="flex flex-col gap-20 lg:sticky lg:top-[120px] lg:self-start">
          <Eyebrow tone="lime">Apply</Eyebrow>
          <h2 id="apply-title" className="type-mobile-h2 lg:type-h2">
            Show us what you’ve built.
          </h2>
          <p className="type-body-l text-paper-muted">
            A real person reads every application and replies within 5 working days — yes or no.
          </p>
          <ul className="flex flex-col gap-12">
            {['No CV needed — a link is enough', 'Salary band shared before the first interview', 'Paid work sample, or show work you’ve already done'].map((t) => (
              <li key={t} className="type-body flex gap-12">
                <Check aria-hidden="true" size={20} strokeWidth={2.5} className="mt-[2px] shrink-0 text-lime" />
                {t}
              </li>
            ))}
          </ul>
          <p className="type-body-s text-paper-muted">
            Prefer email?{' '}
            <a href={`mailto:${email}`} className="text-white underline underline-offset-4">
              {email}
            </a>
          </p>
        </div>
        <div data-reveal style={revealDelay(1)}>
          {/* useSearchParams (role pre-select) needs a Suspense boundary on a static page. */}
          <Suspense>
            <ApplicationForm email={email} />
          </Suspense>
        </div>
      </div>
    </section>
  )
}
