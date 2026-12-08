import type { Metadata } from 'next'

import { CookieSettingsButton } from '@/components/cookies/CookieConsent'
import { LegalPage } from '@/components/legal/LegalPage'
import { cookies } from '@/content/legal'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Cookie Policy',
  kicker: 'Legal',
  description: cookies.intro,
  path: '/cookies',
})

/** Cookie Policy — no Figma design; copy in src/content/legal.ts. The box beside the contents opens the settings popup. */
export default function CookiesPage() {
  return (
    <LegalPage
      doc={cookies}
      path="/cookies"
      aside={
        <div className="on-dark flex flex-col gap-12 rounded-md bg-ink p-20 text-white">
          <p className="type-ui">Your cookie choice</p>
          <p className="type-body-s text-paper-muted">See or change what you allowed. It takes effect straight away.</p>
          <CookieSettingsButton className="type-ui inline-flex h-48 items-center justify-center rounded-pill bg-lime px-20 text-ink transition-colors duration-[var(--duration-fast)] hover:bg-[#c8f52e]" />
        </div>
      }
    />
  )
}
