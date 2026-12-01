// FALLBACK + SEED content for the Payload globals "Navigation" and "Fact sheet".
// The live site reads from the CMS (src/lib/cms.ts); these values are used only to seed an empty
// database (npm run seed) and as a safety net if the CMS is unreachable.
// Copy mirrors Figma (Header Theme=Dark/Light, Footer Theme=Light) as of 1 Dec 2026.

export type NavLink = { label: string; href: string; hasMenu?: boolean }

export const primaryNav: NavLink[] = [
  { label: 'Services', href: '/services', hasMenu: true },
  { label: 'Industries', href: '/industries', hasMenu: true },
  { label: 'Work', href: '/work' },
  { label: 'Resources', href: '/insights', hasMenu: true },
  { label: 'Company', href: '/about', hasMenu: true },
]

export const contactLink = { label: 'Contact', href: '/contact' }

export const headerCta = { label: 'Book a 15-min call', shortLabel: 'Book a call', href: '/contact#book' }

export type FooterLink = { label: string; href: string; tag?: string }
export type FooterColumn = { heading: string; links: FooterLink[] }

export const footerColumns: FooterColumn[] = [
  {
    heading: 'AI solutions',
    links: [
      { label: 'AI agents', href: '/services/automate/ai-agent-development', tag: 'Trending' },
      { label: 'Voice AI agents', href: '/services/automate/voice-ai-agents', tag: 'Trending' },
      { label: 'Generative AI', href: '/services/automate/generative-ai-development', tag: 'Trending' },
      { label: 'WhatsApp AI chatbot', href: '/services/automate/whatsapp-ai-chatbot' },
      { label: 'AI automation (n8n)', href: '/services/automate/workflow-automation' },
    ],
  },
  {
    heading: 'Services',
    links: [
      { label: 'Website development', href: '/services/build/website-development' },
      { label: 'App development', href: '/services/build/mobile-app-development' },
      { label: 'Custom software', href: '/services/build/custom-software-development' },
      { label: 'Cloud & data', href: '/services/scale' },
      { label: 'Marketing & SEO', href: '/services/grow' },
    ],
  },
  {
    heading: 'Industries',
    links: [
      { label: 'Real estate', href: '/industries/real-estate' },
      { label: 'Healthcare', href: '/industries/healthcare' },
      { label: 'Manufacturing & export', href: '/industries/manufacturing-export' },
      { label: 'Education', href: '/industries/education' },
      { label: 'E-commerce & D2C', href: '/industries/ecommerce-d2c' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About us', href: '/about' },
      { label: 'Case studies', href: '/work' },
      { label: 'Blog & guides', href: '/insights' },
      { label: 'Careers', href: '/careers' },
      { label: 'Contact', href: '/contact' },
    ],
  },
]

// DUMMY until confirmed — see docs/generated/dummy-data-register.md and the Figma FACT SHEET.
export const company = {
  name: 'growthpilot.ai',
  description:
    'growthpilot.ai is a software, marketing and AI automation partner for SMEs and mid-market companies in India, the UAE and the UK.',
  tagline: 'AI development, marketing and automation for growing businesses worldwide.',
  email: 'hello@growthpilot.ai',
  phone: '+00 000 000 0000',
  ratings: [
    { source: 'Clutch', score: '5.0' },
    { source: 'Google', score: '4.9' },
    { source: 'G2', score: '4.8' },
  ],
  trust: ['GDPR compliant', 'Your data never trains AI models', 'NDA on request'],
  socials: [
    { name: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { name: 'Instagram', href: 'https://www.instagram.com/' },
    { name: 'X', href: 'https://x.com/' },
    { name: 'YouTube', href: 'https://www.youtube.com/' },
    { name: 'Facebook', href: 'https://www.facebook.com/' },
  ],
  legal: [
    { label: 'Privacy', href: '/privacy' },
    { label: 'Terms', href: '/terms' },
    { label: 'Cookies', href: '/cookies' },
    { label: 'Sitemap', href: '/sitemap.xml' },
  ],
} as const
