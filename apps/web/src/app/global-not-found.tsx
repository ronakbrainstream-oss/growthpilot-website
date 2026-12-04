import type { Metadata } from 'next'

import { Footer } from '@/components/footer/Footer'
import { Header } from '@/components/header/Header'
import { NotFoundContent } from '@/components/not-found/NotFoundContent'

import { siteUrl } from '@/lib/site'

import { fontVariables } from './fonts'
import './(frontend)/styles.css'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Page not found | growthpilot.ai',
  description: 'This page doesn’t exist. Find services, case studies and ways to contact us.',
  robots: { index: false },
}

/**
 * 404 for any URL no route matches. The site has two root layouts (frontend and Payload admin), so this
 * renders its own document with the same fonts, styles, header and footer as the site layout.
 */
export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontVariables}>
      <body>
        <Header theme="dark" />
        <main id="main">
          <NotFoundContent />
        </main>
        <Footer />
      </body>
    </html>
  )
}
