import Image from 'next/image'

import { revealDelay } from '@/components/motion/reveal'
import { PlatformsRow } from '@/components/platforms/PlatformsRow'
import { trustedBy } from '@/content/home'
import { getFactSheet } from '@/lib/cms'

/** Figma: "<section> Trusted by — client logos" (17:2193) — ratings row, placeholder client marks, "Platforms we build on" row. */
export async function TrustedBy() {
  const { label, ratings, clients } = trustedBy
  // Review-profile links come from the CMS (FactSheet → Proof), matched by source name.
  const { ratings: cmsRatings } = await getFactSheet()
  const urlFor = (source: string) => cmsRatings.find((c) => c.source === source)?.url
  return (
    <section aria-label="Clients, ratings and platforms" className="bg-white text-ink">
      <div className="container-site flex flex-col items-center gap-[28px] pt-48 pb-56">
        <div data-reveal className="flex flex-wrap items-center justify-center gap-20">
          <p className="type-label text-muted">{label}</p>
          <span aria-hidden="true" className="hidden h-20 w-px bg-ink/20 md:block" />
          <ul className="flex flex-wrap items-center gap-20" aria-label="Ratings">
            {ratings.map((r) => {
              const url = urlFor(r.source)
              const content = (
                <>
                  <Image
                    src={r.logo}
                    alt={r.showName ? '' : r.source}
                    width={r.logoWidth}
                    height={r.logoHeight}
                  />
                  {r.showName && <span>{r.source}</span>}
                  <span>
                    {r.score}{' '}
                    <span aria-hidden="true" className="text-star-on-light">
                      ★
                    </span>
                    <span className="sr-only"> out of 5</span>
                  </span>
                </>
              )
              return (
                <li key={r.source} className="type-ui">
                  {url ? (
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-8 underline-offset-4 hover:underline"
                    >
                      {content}
                      <span className="sr-only"> (read our reviews, opens in a new tab)</span>
                    </a>
                  ) : (
                    <span className="flex items-center gap-8">{content}</span>
                  )}
                </li>
              )
            })}
          </ul>
        </div>

        <ul
          data-reveal
          style={revealDelay(1)}
          aria-label="Some of our clients"
          className="flex w-full flex-wrap items-center justify-center gap-x-48 gap-y-24 lg:justify-between lg:gap-24"
        >
          {clients.map((c) => (
            <li key={c.name}>
              <Image src={c.logo} alt={c.name} width={c.width} height={c.height} />
            </li>
          ))}
        </ul>

        <PlatformsRow style={revealDelay(2)} />
      </div>
    </section>
  )
}
