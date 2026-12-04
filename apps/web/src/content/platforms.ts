// Platforms we use — NOT a partnership claim. Official, unmodified logo files (sources in assets/IMAGE-SOURCES.md).
// ⚠ LAUNCH CHECK: Meta, HubSpot, AWS and Google say written permission is needed for logo use — confirm before go-live.
// `display` = rendered height in px, tuned so the marks look the same optical size.
// Used on Home ("Trusted by") and Services overview (in place of Figma's "Partner badges strip").
export type Platform = { name: string; logo?: { src: string; width: number; height: number; display: number } }

export const platformsLabel = 'Platforms we build on'

export const platforms: Platform[] = [
  { name: 'WhatsApp', logo: { src: '/images/platforms/whatsapp.svg', width: 1487, height: 346, display: 20 } },
  { name: 'Meta', logo: { src: '/images/platforms/meta.svg', width: 50, height: 11, display: 17 } },
  { name: 'HubSpot', logo: { src: '/images/platforms/hubspot.svg', width: 1256, height: 356, display: 20 } },
  { name: 'AWS', logo: { src: '/images/platforms/aws.svg', width: 478, height: 296, display: 24 } },
  { name: 'Google', logo: { src: '/images/platforms/google.svg', width: 74, height: 24, display: 22 } },
]
