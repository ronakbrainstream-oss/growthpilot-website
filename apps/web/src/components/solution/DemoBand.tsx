import { MessageCircle } from 'lucide-react'
import Image from 'next/image'

import { revealDelay } from '@/components/motion/reveal'
import { Eyebrow } from '@/components/section/Eyebrow'
import { demoNumber, type Solution } from '@/content/solutions'

/**
 * Figma: "<section> Try it now — demo" (70:9480) — photo (420 × 280), copy (596), QR card (200 × 232).
 * Anchor target `#demo` for every "Try the demo" button. LAUNCH CHECK: the number and QR are placeholders.
 */
export function DemoBand({ data }: { data: Solution['demo'] }) {
  return (
    <section id="demo" aria-labelledby="demo-title" className="on-dark scroll-mt-80 bg-ink text-white">
      <div className="container-site grid grid-cols-[minmax(0,1fr)] items-center gap-40 py-96 lg:grid-cols-[420px_1fr_200px] lg:gap-64">
        <Image
          data-reveal
          src={data.image.src}
          alt={data.image.alt}
          width={data.image.width}
          height={data.image.height}
          sizes="(min-width: 1024px) 420px, 100vw"
          className="aspect-[3/2] w-full rounded-md object-cover"
        />
        <div data-reveal style={revealDelay(1)} className="flex flex-col gap-20">
          <Eyebrow tone="lime">Try it now</Eyebrow>
          <h2 id="demo-title" className="type-mobile-h2 lg:type-h3">
            {data.title}
          </h2>
          <p className="type-body-l text-paper-muted">{data.text}</p>
          <a href={demoNumber.href} className="type-title flex items-center gap-12 self-start underline-offset-4 hover:underline">
            <MessageCircle aria-hidden="true" size={24} strokeWidth={2} className="text-lime" />
            {demoNumber.display} · demo
          </a>
        </div>
        {/* QR placeholder until the demo number exists — a code that points nowhere would be worse than none. */}
        <div data-reveal style={revealDelay(2)} className="hidden flex-col items-center gap-12 rounded-md bg-white p-20 text-ink lg:flex">
          <div aria-hidden="true" className="size-[160px] rounded-sm border-2 border-dashed border-muted" />
          <p className="type-label text-muted">Scan to chat</p>
        </div>
      </div>
    </section>
  )
}
