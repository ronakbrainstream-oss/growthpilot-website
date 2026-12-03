import { ArrowUpRight, ShieldCheck } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

import { engines } from '@/content/service-catalogue'
import { caseHref, caseIndustries, type CaseStudy } from '@/content/work'

/**
 * Figma: "Case card" in "All cases" (69:3560) — photo 16:10, engine tag, industry · country, client, title (24),
 * two metrics (32) and "Read story". The whole card is one link (stretched over the title link).
 */
export function CaseCard({ item }: { item: CaseStudy }) {
  const engine = engines.find((e) => e.key === item.engine)?.name
  const industry = caseIndustries.find((i) => i.key === item.industry)?.label
  return (
    <article className="group relative flex h-full flex-col gap-16">
      <div className="relative">
        <Image
          src={item.image.src}
          alt={item.image.alt}
          width={item.image.width}
          height={item.image.height}
          sizes="(min-width: 1024px) 432px, (min-width: 640px) 50vw, 100vw"
          className="aspect-[16/10] w-full rounded-md object-cover"
        />
        <span className="type-label absolute top-16 left-16 rounded-pill bg-paper px-12 py-[6px] text-ink">{engine}</span>
      </div>
      <p className="type-label text-ember-text">
        {industry} · {item.country}
      </p>
      {item.client ? (
        <p className="type-ui text-muted">{item.client}</p>
      ) : (
        <p className="type-ui flex items-center gap-8 text-muted">
          <ShieldCheck aria-hidden="true" size={18} strokeWidth={2} />
          Under NDA · client approved the numbers
        </p>
      )}
      <h3 className="type-title">
        <Link href={caseHref(item.slug)} className="after:absolute after:inset-0 after:content-['']">
          {item.title}
        </Link>
      </h3>
      <dl className="mt-auto grid grid-cols-2 border-t border-ink pt-16">
        {item.metrics.map((m, i) => (
          <div key={m.label} className={`flex flex-col-reverse gap-4 ${i > 0 ? 'border-l border-ink pl-16' : 'pr-16'}`}>
            <dt className="type-body-s text-muted">{m.label}</dt>
            <dd className="type-h3 m-0">{m.value}</dd>
          </div>
        ))}
      </dl>
      <span aria-hidden="true" className="type-ui flex items-center gap-4">
        Read story
        <ArrowUpRight
          size={18}
          strokeWidth={2}
          className="transition-transform duration-[var(--duration-fast)] group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
        />
      </span>
    </article>
  )
}
