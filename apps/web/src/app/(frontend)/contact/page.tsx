import type { Metadata } from 'next'

import { ContactHero } from '@/components/contact/ContactHero'
import { ContactFaq, ContactTrust, Inboxes, NextSteps, Offices } from '@/components/contact/ContactSections'

export const metadata: Metadata = {
  title: 'Contact — talk to a senior lead',
  description:
    'Tell us what you need and a senior lead replies within one business day. Book a 15-minute call, WhatsApp us or email. Offices in India, the UAE and the UK.',
  alternates: { canonical: '/contact' },
}

/** Contact — Figma "Contact — Desktop 1440 (/contact)" (61:4366). Section order matches the design. */
export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <NextSteps />
      <Inboxes />
      <Offices />
      <ContactTrust />
      <ContactFaq />
    </>
  )
}
