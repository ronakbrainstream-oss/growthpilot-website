import Image from 'next/image'
import type { CSSProperties } from 'react'

import { platforms, platformsLabel } from '@/content/platforms'

/** "Platforms we build on" — label + logo pills. Replaces Figma's text "Partner badges strip" (no partnership claim). */
export function PlatformsRow({ style }: { style?: CSSProperties }) {
  return (
    <div data-reveal style={style} className="flex flex-wrap items-center justify-center gap-12">
      <p className="type-label text-muted">{platformsLabel}</p>
      <ul className="flex flex-wrap justify-center gap-12" aria-label={platformsLabel}>
        {platforms.map((p) => (
          <li
            key={p.name}
            className="type-body-s flex h-[43px] items-center rounded-pill border border-ink/20 px-16"
          >
            {p.logo ? (
              // Official file, unmodified, small — never the most prominent thing on the page.
              <Image
                src={p.logo.src}
                alt={p.name}
                width={Math.round((p.logo.width / p.logo.height) * p.logo.display)}
                height={p.logo.display}
                style={{ height: p.logo.display, width: 'auto' }}
              />
            ) : (
              p.name
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
