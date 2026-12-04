import Image from 'next/image'

import { Breadcrumb } from '@/components/breadcrumb/Breadcrumb'
import type { CaseDetail } from '@/content/case-studies'
import { caseHref, type CaseStudy } from '@/content/work'

/**
 * Figma: "<section> Case hero — outcome + wide photo + facts" — breadcrumb, three tags, H1 (72) + intro, wide photo
 * (1344 × 760) with caption, then the five client facts in one ruled row.
 */
export function CaseHero({ item, detail }: { item: CaseStudy; detail: CaseDetail }) {
  return (
    <section aria-labelledby="case-title" className="on-dark bg-ink text-white">
      <div className="container-site hero-fade flex flex-col gap-48 pt-40 pb-64">
        <Breadcrumb
          theme="dark"
          items={[
            { label: 'Home', href: '/' },
            { label: 'Work', href: '/work' },
            { label: detail.industryLabel, href: `/work?industry=${item.industry}` },
            { label: item.client ?? 'Under NDA', href: caseHref(item.slug) },
          ]}
        />
        <div className="grid gap-32 lg:grid-cols-[minmax(320px,1fr)_minmax(0,440px)] lg:items-end lg:gap-64">
          <div className="flex flex-col gap-24">
            <ul className="flex flex-wrap gap-8" aria-label="Tags">
              {[detail.industryLabel, detail.engineTag, detail.engagementTag].map((t, i) => (
                <li key={t} className={`type-label rounded-pill px-12 py-[6px] ${i === 0 ? 'bg-lime text-ink' : 'border border-white'}`}>
                  {t}
                </li>
              ))}
            </ul>
            <h1 id="case-title" className="type-mobile-display lg:type-h1">
              {detail.title}
            </h1>
          </div>
          <p className="type-body-l text-paper-muted">{detail.intro}</p>
        </div>
        <figure className="flex flex-col gap-12">
          <Image
            src={item.image.src}
            alt={item.image.alt}
            width={item.image.width}
            height={item.image.height}
            sizes="(min-width: 1440px) 1344px, 100vw"
            priority
            className="aspect-[1344/760] w-full rounded-md object-cover"
          />
          <figcaption className="type-body-s text-paper-muted">{detail.caption}</figcaption>
        </figure>
        <dl className="grid grid-cols-2 gap-y-24 border-t border-white pt-24 lg:grid-cols-5">
          {detail.facts.map((f, i) => (
            <div key={f.label} className={`flex flex-col gap-8 pr-20 ${i > 0 ? 'lg:border-l lg:border-white lg:pl-20' : ''}`}>
              <dt className="type-label text-paper-muted">{f.label}</dt>
              <dd className="type-body m-0">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
