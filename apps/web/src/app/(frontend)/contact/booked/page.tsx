import type { Metadata } from 'next'

import { BeforeTheCall, BookedHero, NoEmail, WhileYouWait } from '@/components/next-steps/NextStepsSections'

export const metadata: Metadata = {
  title: 'Your call is booked',
  robots: { index: false, follow: true },
  alternates: { canonical: '/contact/booked' },
}

/**
 * Call booked — Figma "Call booked — Desktop 1440". LAUNCH CHECK: the booking tool should redirect here and pass the
 * real slot; until then the page shows the sample booking from src/content/next-steps.ts.
 */
export default function CallBookedPage() {
  return (
    <>
      <BookedHero />
      <BeforeTheCall />
      <WhileYouWait title="While you wait, see how we work." />
      <NoEmail />
    </>
  )
}
