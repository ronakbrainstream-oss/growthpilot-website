import { Breadcrumb } from '@/components/breadcrumb/Breadcrumb'
import { Eyebrow } from '@/components/section/Eyebrow'
import { StatStrip } from '@/components/section/StatStrip'
import { hero } from '@/content/work'

/** Figma: "<section> Work hero + proof strip" (69:3404) — H1 (112) left, intro right (424), proof strip with white values. */
export function WorkHero() {
  return (
    <section aria-labelledby="work-title" className="on-dark bg-ink text-white">
      <div className="container-site hero-fade flex flex-col gap-64 pt-40 pb-96">
        <Breadcrumb
          theme="dark"
          items={[
            { label: 'Home', href: '/' },
            { label: 'Work', href: '/work' },
          ]}
        />
        <div className="flex flex-col gap-32 lg:flex-row lg:items-end lg:justify-between lg:gap-48">
          <div className="flex flex-col gap-24 lg:max-w-[840px]">
            <Eyebrow tone="lime">Work</Eyebrow>
            <h1 id="work-title" className="type-mobile-display lg:type-display">
              {hero.title}
            </h1>
          </div>
          <p className="type-body-l text-paper-muted lg:max-w-[424px]">{hero.intro}</p>
        </div>
        <StatStrip items={hero.proof} tone="white" label="Our track record" />
      </div>
    </section>
  )
}
