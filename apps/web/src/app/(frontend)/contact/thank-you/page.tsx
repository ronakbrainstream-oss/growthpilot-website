import type { Metadata } from 'next'

import { NoEmail, ThankYouHero, WhatHappensNext, WhileYouWait } from '@/components/next-steps/NextStepsSections'

// A confirmation page: never indexed, never linked from the menus.
export const metadata: Metadata = {
  title: 'Thanks — your enquiry is with us',
  robots: { index: false, follow: true },
  alternates: { canonical: '/contact/thank-you' },
}

/** Thank-you — Figma "Thank-you — Desktop 1440". The contact form sends visitors here after a successful send. */
export default function ThankYouPage() {
  return (
    <>
      <ThankYouHero />
      <WhatHappensNext />
      <WhileYouWait title="See how we work before we talk." />
      <NoEmail />
    </>
  )
}
