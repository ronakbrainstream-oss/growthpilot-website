import { ArrowUpRight, Check } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

import { Breadcrumb } from '@/components/breadcrumb/Breadcrumb'
import { Button } from '@/components/button/Button'
import { TextLink } from '@/components/link/TextLink'
import { revealDelay } from '@/components/motion/reveal'
import { Eyebrow } from '@/components/section/Eyebrow'
import { SectionHead } from '@/components/section/SectionHead'
import { StatStrip } from '@/components/section/StatStrip'
import { careers, cta, engage, givingBack, hero, leaders, numbers, offices, promises, purpose, serve, story, voices } from '@/content/about'
import { industries, industryHref } from '@/content/industries'

/** Figma: "<section> Hero — About us" — breadcrumb, eyebrow, H1 (60), intro left; team photo (632 × 420) right. */
export function AboutHero() {
  return (
    <section aria-labelledby="about-title" className="on-dark bg-ink text-white">
      <div className="container-site hero-fade flex flex-col gap-48 pt-40 pb-96">
        <Breadcrumb
          theme="dark"
          items={[
            { label: 'Home', href: '/' },
            { label: 'Company', href: '/about' },
            { label: 'About us', href: '/about' },
          ]}
        />
        <div className="grid items-center gap-40 lg:grid-cols-[minmax(320px,1fr)_minmax(0,632px)] lg:gap-64">
          <div className="flex flex-col gap-24">
            <Eyebrow tone="lime">About us</Eyebrow>
            <h1 id="about-title" className="type-mobile-display lg:type-h2">
              {hero.title}
            </h1>
            <p className="type-body-l text-paper-muted">{hero.intro}</p>
          </div>
          <Image
            src={hero.image.src}
            alt={hero.image.alt}
            width={hero.image.width}
            height={hero.image.height}
            sizes="(min-width: 1024px) 632px, 100vw"
            priority
            className="aspect-[632/420] w-full rounded-md object-cover"
          />
        </div>
      </div>
    </section>
  )
}

/** Figma: "<section> Numbers + clients" — four stats, footnote, client names (text only until logos are approved). */
export function Numbers() {
  return (
    <section aria-label="growthpilot.ai in numbers" className="on-dark bg-ink text-white">
      <div className="container-site flex flex-col gap-32 py-64">
        <StatStrip items={numbers.stats} tone="white" label="growthpilot.ai in numbers" />
        <p className="type-body-s text-paper-muted">{numbers.footnote}</p>
        <div className="flex flex-col gap-16 border-t border-white/30 pt-24 lg:flex-row lg:items-center lg:gap-40">
          <p className="type-label shrink-0 text-paper-muted">Trusted by</p>
          <ul className="flex flex-wrap gap-x-40 gap-y-12">
            {numbers.clients.map((c) => (
              <li key={c} className="type-title text-paper-muted">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/** Figma: "<section> Purpose — measurable" — purpose H2 left, how we hold ourselves to it right. */
export function Purpose() {
  return (
    <section aria-labelledby="purpose-title" className="bg-paper text-ink">
      <div className="container-site grid gap-48 py-96 lg:grid-cols-2 lg:gap-80 lg:py-[128px]">
        <div data-reveal className="flex flex-col gap-16">
          <Eyebrow tone="ember">Our purpose</Eyebrow>
          <h2 id="purpose-title" className="type-mobile-h2 lg:type-h2">
            {purpose.title}
          </h2>
        </div>
        <div data-reveal style={revealDelay(1)} className="flex flex-col gap-16">
          <h3 className="type-label">How we hold ourselves to it</h3>
          <ul className="flex flex-col">
            {purpose.points.map((p) => (
              <li key={p.title} className="flex flex-col gap-8 border-t border-ink py-20">
                <p className="type-title">{p.title}</p>
                <p className="type-body text-muted">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/** Figma: "<section> Our story" — founding story + quote left, milestones 2019–2026 right. */
export function Story() {
  return (
    <section id="story" aria-labelledby="story-title" className="scroll-mt-[100px] bg-white text-ink">
      <div className="container-site grid gap-48 py-96 lg:grid-cols-[minmax(0,520px)_minmax(320px,1fr)] lg:gap-96 lg:py-[128px]">
        <div data-reveal className="flex flex-col gap-20 lg:sticky lg:top-[120px] lg:self-start">
          <Eyebrow tone="ember">Our story</Eyebrow>
          <h2 id="story-title" className="type-h3">
            {story.title}
          </h2>
          <p className="type-body-l text-muted">{story.text}</p>
          <p className="type-ui">{story.attribution}</p>
        </div>
        <ol className="flex flex-col">
          {story.milestones.map((m, i) => (
            <li key={m.year} data-reveal style={revealDelay(i)} className="grid gap-8 border-t border-ink py-20 sm:grid-cols-[96px_1fr] sm:gap-24">
              <p className="type-title text-ember-text">{m.year}</p>
              <div className="flex flex-col gap-4">
                <h3 className="type-title">{m.title}</h3>
                <p className="type-body text-muted">{m.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/** Figma: "<section> How we work — our commitments" — six numbered promises in two columns. */
export function Promises() {
  return (
    <section id="how-we-work" aria-labelledby="promises-title" className="scroll-mt-[100px] bg-paper text-ink">
      <div className="container-site flex flex-col gap-48 py-96 lg:py-[128px]">
        <SectionHead id="promises-title" eyebrow="How we work" eyebrowTone="ember" title={promises.title} aside={<p className="type-body text-muted">{promises.intro}</p>} />
        <ol className="grid gap-x-64 lg:grid-cols-2">
          {promises.items.map((p, i) => (
            <li key={p.title} data-reveal style={revealDelay(i % 2)} className="flex gap-24 border-t border-ink py-24">
              <span className="type-label shrink-0 pt-[6px] text-ember-text">{String(i + 1).padStart(2, '0')}</span>
              <div className="flex flex-col gap-8">
                <h3 className="type-title">{p.title}</h3>
                <p className="type-body text-muted">{p.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/** Figma: "<section> How we engage — process + models" — four stages (ol) and three commercial models. */
export function Engage() {
  return (
    <section aria-labelledby="engage-title" className="bg-white text-ink">
      <div className="container-site flex flex-col gap-48 py-96 lg:py-[128px]">
        <SectionHead id="engage-title" eyebrow="How we engage" eyebrowTone="ember" title={engage.title} aside={<p className="type-body text-muted">{engage.intro}</p>} />
        <ol className="grid gap-24 border-t border-ink pt-24 sm:grid-cols-2 lg:grid-cols-4">
          {engage.stages.map((s, i) => (
            <li key={s.title} data-reveal style={revealDelay(i)} className="flex flex-col gap-8">
              <p className="type-label text-muted">
                <span className="text-ember-text">{String(i + 1).padStart(2, '0')}</span> · {s.time}
              </p>
              <h3 className="type-title">{s.title}</h3>
              <p className="type-body text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
        <ul className="grid gap-24 lg:grid-cols-3">
          {engage.models.map((m, i) => (
            <li key={m.title} data-reveal style={revealDelay(i)}>
              <Link href={m.href} className="group flex h-full flex-col gap-8 rounded-md bg-paper p-24 transition-colors duration-[var(--duration-fast)] hover:bg-ink hover:text-white">
                <span className="flex items-center justify-between">
                  <span className="type-title">{m.title}</span>
                  <ArrowUpRight aria-hidden="true" size={20} strokeWidth={2} />
                </span>
                <span className="type-body">{m.text}</span>
                <span className="type-body-s text-muted group-hover:text-paper-muted">{m.term}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** Figma: "<section> Leadership" — four leaders with monograms (photos with consent later). */
export function Leadership() {
  return (
    <section id="leadership" aria-labelledby="leaders-title" className="scroll-mt-[100px] bg-paper text-ink">
      <div className="container-site flex flex-col gap-48 py-96 lg:py-[128px]">
        <SectionHead id="leaders-title" eyebrow="Leadership" eyebrowTone="ember" title={leaders.title} aside={<p className="type-body text-muted">{leaders.intro}</p>} />
        <ul className="grid gap-24 sm:grid-cols-2 lg:grid-cols-4">
          {leaders.people.map((p, i) => (
            <li key={p.name} data-reveal style={revealDelay(i)} className="flex flex-col gap-16 rounded-md bg-white p-24">
              <span aria-hidden="true" className="type-h2 flex aspect-square w-full items-center justify-center rounded-sm bg-ink text-lime">
                {p.initials}
              </span>
              <div className="flex flex-col gap-4">
                <h3 className="type-title">{p.name}</h3>
                <p className="type-body-s text-ember-text">{p.role}</p>
              </div>
              <p className="type-body-s text-muted">{p.text}</p>
              <a href={leaders.linkedin} target="_blank" rel="noopener noreferrer" className="type-ui mt-auto flex items-center gap-4 hover:underline hover:underline-offset-4">
                LinkedIn <span className="sr-only">profile of {p.name} (opens in a new tab)</span>
                <ArrowUpRight aria-hidden="true" size={16} strokeWidth={2} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** Figma: "<section> Client perspective" — lead quote (32) and three short quotes. */
export function Voices() {
  return (
    <section aria-labelledby="voices-title" className="on-dark bg-ink text-white">
      <div className="container-site flex flex-col gap-48 py-96 lg:py-[128px]">
        <figure data-reveal className="flex max-w-[1060px] flex-col gap-20">
          <h2 id="voices-title" className="type-label text-lime">
            Why clients stay
          </h2>
          <blockquote className="type-mobile-h2 lg:type-h3">{voices.lead.quote}</blockquote>
          <figcaption className="type-body-s text-paper-muted">{voices.lead.author}</figcaption>
        </figure>
        <ul className="grid gap-24 border-t border-white/30 pt-32 lg:grid-cols-3">
          {voices.more.map((v, i) => (
            <li key={v.author} data-reveal style={revealDelay(i)}>
              <figure className="flex flex-col gap-12">
                <blockquote className="type-body-l">{v.quote}</blockquote>
                <figcaption className="type-body-s text-paper-muted">{v.author}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** Figma: "<section> Industries + partners" — industry links left, platform names right, ISO status note. */
export function Serve() {
  return (
    <section aria-labelledby="serve-title" className="bg-white text-ink">
      <div className="container-site flex flex-col gap-48 py-96 lg:py-[128px]">
        <SectionHead id="serve-title" eyebrow="Who we serve" eyebrowTone="ember" title={serve.title} />
        <div className="grid gap-48 lg:grid-cols-2 lg:gap-80">
          <div data-reveal className="flex flex-col gap-16">
            <h3 className="type-label">Industries</h3>
            <ul className="flex flex-wrap gap-8">
              {industries.map((ind) => (
                <li key={ind.slug}>
                  <Link href={industryHref(ind.slug)} className="type-body-s block rounded-pill border border-ink px-[14px] py-8 hover:bg-ink hover:text-white">
                    {ind.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal style={revealDelay(1)} className="flex flex-col gap-16">
            <h3 className="type-label">Partners & platforms</h3>
            <ul className="flex flex-wrap gap-8">
              {serve.partners.map((p) => (
                <li key={p} className="type-body-s rounded-pill bg-paper px-[14px] py-8">
                  {p}
                </li>
              ))}
            </ul>
            <p className="type-body-s text-muted">{serve.iso}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Figma: "<section> Where we work — offices" — a real table: location, role, local hours, contact. */
export function Offices() {
  return (
    <section id="offices" aria-labelledby="offices-title" className="scroll-mt-[100px] bg-paper text-ink">
      <div className="container-site flex flex-col gap-48 py-96 lg:py-[128px]">
        <SectionHead id="offices-title" eyebrow="Where we work" eyebrowTone="ember" title={offices.title} aside={<p className="type-body text-muted">{offices.intro}</p>} />
        <div data-reveal className="md:overflow-x-auto">
          {/* Below 768px each office stacks (labels shown inline); from 768px it is the Figma table. */}
          <table className="w-full border-collapse text-left md:min-w-[760px]">
            <thead className="max-md:sr-only">
              <tr className="border-b border-ink">
                {['Location', 'Role', 'Hours (local)', 'Contact'].map((h) => (
                  <th key={h} scope="col" className="type-label py-12 pr-24 font-normal text-muted">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {offices.rows.map((r) => (
                <tr key={r.location} className="border-b border-ink/20 max-md:flex max-md:flex-col max-md:gap-8 max-md:py-20">
                  <th scope="row" className="type-title py-20 pr-24 font-medium max-md:py-0">
                    {r.location}
                  </th>
                  <td className="type-body py-20 pr-24 text-muted max-md:py-0">{r.role}</td>
                  <td className="type-body py-20 pr-24 max-md:py-0">
                    <span className="type-label mr-8 text-muted md:hidden">Hours</span>
                    {r.hours}
                  </td>
                  <td className="type-body py-20 max-md:py-0">
                    <a href={`mailto:${r.email}`} className="underline underline-offset-4 hover:text-ember-text">
                      {r.email}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="type-body-s text-muted">{offices.entities}</p>
      </div>
    </section>
  )
}

/** Figma: "<section> Giving back + playbooks" — programme left, published methods right. */
export function GivingBack() {
  return (
    <section aria-labelledby="giving-title" className="bg-white text-ink">
      <div className="container-site grid gap-48 py-96 lg:grid-cols-2 lg:gap-80 lg:py-[128px]">
        <div data-reveal className="flex flex-col gap-16">
          <Eyebrow tone="ember">Giving back</Eyebrow>
          <h2 id="giving-title" className="type-h3">
            {givingBack.title}
          </h2>
          <p className="type-body-l text-muted">{givingBack.text}</p>
          <p className="type-body-s text-muted">{givingBack.note}</p>
        </div>
        <div data-reveal style={revealDelay(1)} className="flex flex-col gap-16">
          <Eyebrow tone="ember">Playbooks we publish</Eyebrow>
          <h2 className="type-h3">{givingBack.playbooksTitle}</h2>
          <ul className="flex flex-col">
            {givingBack.playbooks.map((p) => (
              <li key={p.label} className="border-t border-ink">
                <Link href={p.href} className="type-title flex items-center justify-between gap-16 py-16 hover:text-ember-text">
                  {p.label}
                  <ArrowUpRight aria-hidden="true" size={20} strokeWidth={2} className="shrink-0" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/** Figma: "<section> Careers teaser" — photo (560 × 380) + four reasons and two links. */
export function Careers() {
  return (
    <section id="careers" aria-labelledby="careers-title" className="scroll-mt-[100px] bg-paper text-ink">
      <div className="container-site grid items-center gap-48 py-96 lg:grid-cols-[minmax(0,560px)_minmax(320px,1fr)] lg:gap-80 lg:py-[128px]">
        <Image
          data-reveal
          src={careers.image.src}
          alt={careers.image.alt}
          width={careers.image.width}
          height={careers.image.height}
          sizes="(min-width: 1024px) 560px, 100vw"
          className="aspect-[560/380] w-full rounded-md object-cover"
        />
        <div data-reveal style={revealDelay(1)} className="flex flex-col gap-24">
          <Eyebrow tone="ember">Careers</Eyebrow>
          <h2 id="careers-title" className="type-h3">
            {careers.title}
          </h2>
          <ul className="flex flex-col gap-12">
            {careers.points.map((p) => (
              <li key={p} className="type-body flex gap-12">
                <Check aria-hidden="true" size={20} strokeWidth={2.5} className="mt-[2px] shrink-0 text-ember-text" />
                {p}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-24">
            <Button href={careers.roles.href}>{careers.roles.label}</Button>
            <a href={careers.life.href} target="_blank" rel="noopener noreferrer" className="type-ui flex items-center gap-4 hover:underline hover:underline-offset-4">
              {careers.life.label}
              <span className="sr-only">(opens in a new tab)</span>
              <ArrowUpRight aria-hidden="true" size={16} strokeWidth={2} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Figma: "<section> Final CTA" — call offer left, reply / call / engagement facts right. */
export function AboutCta() {
  return (
    <section aria-labelledby="about-cta-title" className="on-dark bg-ink text-white">
      <div className="container-site grid items-center gap-48 py-96 lg:grid-cols-[minmax(0,720px)_minmax(320px,1fr)] lg:gap-96 lg:py-[128px]">
        <div data-reveal className="flex flex-col gap-20">
          <Eyebrow tone="lime">{cta.eyebrow}</Eyebrow>
          <h2 id="about-cta-title" className="type-mobile-h2 lg:type-h2">
            {cta.title}
          </h2>
          <p className="type-body-l text-paper-muted">{cta.intro}</p>
          <div className="flex flex-wrap items-center gap-24">
            <Button href="/contact#book" variant="lime">
              Book a 15-min call
            </Button>
            <TextLink href={`mailto:${cta.email}`} tone="plainDark">
              or email {cta.email}
            </TextLink>
          </div>
        </div>
        <dl data-reveal style={revealDelay(1)}>
          {cta.facts.map((f) => (
            <div key={f.label} className="flex gap-16 border-t border-white py-[18px]">
              <dt className="type-label w-[120px] shrink-0 text-lime">{f.label}</dt>
              <dd className="type-body m-0">{f.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
