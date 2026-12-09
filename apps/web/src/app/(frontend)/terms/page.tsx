import type { Metadata } from 'next'

import { LegalPage } from '@/components/legal/LegalPage'
import { terms } from '@/content/legal'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Terms of Use',
  kicker: 'Legal',
  description: terms.intro,
  path: '/terms',
})

/** Terms of Use — no Figma design; copy in src/content/legal.ts (draft, legal review before launch). */
export default function TermsPage() {
  return <LegalPage doc={terms} path="/terms" />
}
