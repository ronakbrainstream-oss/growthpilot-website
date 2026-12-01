import type { Metadata } from 'next'
import { Bricolage_Grotesque, Geist, Geist_Mono, Instrument_Serif } from 'next/font/google'
import React from 'react'

import { Footer } from '@/components/footer/Footer'
import { Header } from '@/components/header/Header'
import './styles.css'

// Self-hosted at build time by next/font — no layout shift, no third-party request.
const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['500', '600'],
  variable: '--font-bricolage',
  display: 'swap',
})
const geist = Geist({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-geist', display: 'swap' })
const geistMono = Geist_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-geist-mono', display: 'swap' })
const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: 'italic',
  variable: '--font-instrument-serif',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'growthpilot.ai — software, marketing and AI automation',
    template: '%s | growthpilot.ai',
  },
  description:
    'Software, marketing and AI automation partner for SMEs and mid-market companies in India, the UAE and the UK.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${geist.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
    >
      <body>
        <Header theme="dark" />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
