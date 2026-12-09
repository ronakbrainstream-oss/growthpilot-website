import type { Metadata } from 'next'
import React from 'react'

import { CookieConsent } from '@/components/cookies/CookieConsent'
import { EnquiryPopup } from '@/components/enquiry/EnquiryPopup'
import { Footer } from '@/components/footer/Footer'
import { Header } from '@/components/header/Header'
import { RevealObserver } from '@/components/motion/RevealObserver'
import { SmoothScroll } from '@/components/motion/SmoothScroll'
import { JsonLd } from '@/components/seo/JsonLd'
import { getFactSheet } from '@/lib/cms'
import { ORG_ID, SITE_NAME, WEBSITE_ID } from '@/lib/seo'
import { absoluteUrl, siteUrl } from '@/lib/site'
import { fontVariables } from '../fonts'
import './styles.css'

export const metadata: Metadata = {
  // Resolves relative Open Graph / canonical URLs against the real domain (NEXT_PUBLIC_SITE_URL).
  metadataBase: new URL(siteUrl),
  title: {
    default: 'growthpilot.ai — software, marketing and AI automation',
    template: '%s | growthpilot.ai',
  },
  description:
    'Software, marketing and AI automation partner for SMEs and mid-market companies in India, the UAE and the UK.',
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const facts = await getFactSheet()
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={fontVariables}
    >
      <head>
        {/* Marks JS as available before first paint, so scroll-reveal styles never hide content without JS. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js-motion')",
          }}
        />
      </head>
      <body>
        <Header theme="dark" />
        <main id="main">{children}</main>
        <Footer />
        <SmoothScroll />
        <RevealObserver />
        <CookieConsent />
        <EnquiryPopup />
        {/* Site-wide entity graph: every page's schema points at these two nodes by @id. */}
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Organization',
                '@id': ORG_ID,
                name: SITE_NAME,
                url: absoluteUrl('/'),
                logo: absoluteUrl('/apple-icon.png'),
                description: facts.description,
                slogan: facts.tagline,
                email: facts.email,
                areaServed: ['IN', 'AE', 'GB'],
                contactPoint: {
                  '@type': 'ContactPoint',
                  contactType: 'sales',
                  email: facts.email,
                  url: absoluteUrl('/contact'),
                  availableLanguage: ['en'],
                },
                // Placeholder phone and social links are left out until the fact sheet holds real ones.
                ...(facts.isDummy
                  ? {}
                  : { telephone: facts.phone, sameAs: facts.socials.map((s) => s.href) }),
              },
              {
                '@type': 'WebSite',
                '@id': WEBSITE_ID,
                name: SITE_NAME,
                url: absoluteUrl('/'),
                inLanguage: 'en',
                publisher: { '@id': ORG_ID },
              },
            ],
          }}
        />
      </body>
    </html>
  )
}
