import type { MetadataRoute } from 'next'

import { absoluteUrl } from '@/lib/site'

/** /robots.txt — crawl the public site; keep the CMS, API and form confirmation pages out. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/admin', '/api/', '/contact/thank-you', '/contact/booked'] }],
    sitemap: absoluteUrl('/sitemap.xml'),
  }
}
