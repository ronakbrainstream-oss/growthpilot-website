import type { Metadata } from 'next'

import { LegalPage } from '@/components/legal/LegalPage'
import { privacy } from '@/content/legal'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Privacy Policy',
  kicker: 'Legal',
  description: privacy.intro,
  path: '/privacy',
})

/** Privacy Policy — no Figma design; copy in src/content/legal.ts (draft, legal review before launch). */
export default function PrivacyPage() {
  return <LegalPage doc={privacy} path="/privacy" />
}
