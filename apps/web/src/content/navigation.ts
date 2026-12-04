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

/**
 * Services mega menu — Figma "Header — Services mega menu (open state)" (7:2123).
 * Service names and slugs come from service-catalogue.ts; this only sets column order, headings and tags.
 * Column order follows Figma (AI first); each heading links to that engine's hub.
 */
export type MenuColumn = {
  engine: 'build' | 'grow' | 'automate' | 'scale'
  heading: string
  trending: string[]
}

export const servicesMenu = {
  columns: <MenuColumn[]>[
    {
      engine: 'automate',
      heading: 'Automate — AI',
      trending: ['ai-agent-development', 'voice-ai-agents'],
    },
    { engine: 'build', heading: 'Build', trending: [] },
    { engine: 'grow', heading: 'Grow — Marketing', trending: ['geo-ai-search'] },
    { engine: 'scale', heading: 'Scale — Cloud & data', trending: [] },
  ],
  // /hire/* pages are not designed (Dedicated teams is one page, no hire-X page farm) — each role opens the roles list.
  teams: {
    label: 'Dedicated teams',
    links: [
      { label: 'AI engineers', href: '/dedicated-teams?role=ai-engineers#roles' },
      { label: 'Full-stack engineers', href: '/dedicated-teams?role=full-stack-engineers#roles' },
      { label: 'Cloud & DevOps engineers', href: '/dedicated-teams?role=cloud-devops-engineers#roles' },
      { label: 'Data engineers', href: '/dedicated-teams?role=data-engineers#roles' },
      { label: 'Mobile engineers', href: '/dedicated-teams?role=mobile-engineers#roles' },
      { label: 'QA engineers', href: '/dedicated-teams?role=qa-engineers#roles' },
    ],
  },
  // DUMMY case (Northpeak Realty) — same figure as Home and the Build hub.
  featured: {
    text: '3.4× more listing visits for a property brokerage in 60 days',
    href: '/work/northpeak-realty',
  },
  all: { label: 'View all services', href: '/services' },
}

/** Industries mega menu — Figma "Header — Industries mega menu (open state)" (19:4527). */
export const industriesMenu = {
  columns: <
    {
      heading: string
      icon: 'chart' | 'search' | 'bot'
      links: { label: string; href: string }[]
    }[]
  >[
    {
      heading: 'Industries',
      icon: 'chart',
      links: [
        { label: 'Real estate', href: '/industries/real-estate' },
        { label: 'Healthcare & clinics', href: '/industries/healthcare-clinics' },
        { label: 'E-commerce & D2C', href: '/industries/e-commerce-d2c' },
        { label: 'Education & coaching', href: '/industries/education-coaching' },
        { label: 'Manufacturing & export', href: '/industries/manufacturing-export' },
      ],
    },
    {
      heading: 'More industries',
      icon: 'search',
      links: [
        { label: 'Financial services', href: '/industries/financial-services' },
        { label: 'Logistics', href: '/industries/logistics' },
        { label: 'Professional services', href: '/industries/professional-services' },
        { label: 'Hospitality & travel', href: '/industries/hospitality-travel' },
        { label: 'SaaS & technology', href: '/industries/saas-technology' },
      ],
    },
    {
      heading: 'Popular solutions',
      icon: 'bot',
      links: [
        { label: 'Real estate lead bot', href: '/solutions/real-estate-lead-bot' },
        { label: 'Clinic booking assistant', href: '/solutions/clinic-booking-assistant' },
        { label: 'Order-tracking assistant', href: '/solutions/order-tracking-assistant' },
        { label: 'B2B export lead engine', href: '/solutions/b2b-export-lead-engine' },
        { label: 'Claims automation agent', href: '/solutions/claims-automation-agent' },
      ],
    },
  ],
  // DUMMY case (Northpeak Realty) — same photo (C_NP) and figure as Home.
  featured: {
    image: {
      src: '/images/home/case-real-estate.jpg',
      alt: 'Bright furnished show-apartment living room with a blue sofa',
      width: 1800,
      height: 1201,
    },
    eyebrow: 'Real estate · UAE',
    title: '3.4× more listing visits in 60 days',
    link: { label: 'Read case study', href: '/work/northpeak-realty' },
  },
  bottom: {
    tag: 'Not listed?',
    text: 'Your industry not listed? Our system adapts to any service or B2B business.',
    link: { label: 'Ask us', href: '/contact' },
    all: { label: 'View all industries', href: '/industries' },
  },
}

/**
 * Resources mega menu — designed 2 Dec 2026 (design-assets/nav-menus-benchmark.md). Topics, playbooks and articles
 * come from the Figma Insights listing (71:10594). Article and topic URLs are placeholders until the CMS collection
 * exists. DUMMY: authors, read times, the "64 articles" count.
 */
export const resourcesMenu = {
  topics: {
    heading: 'Insights',
    href: '/insights',
    links: [
      { label: 'AI & automation', href: '/insights?topic=ai-automation' },
      { label: 'Growth', href: '/insights?topic=growth' },
      { label: 'Build', href: '/insights?topic=build' },
      { label: 'Cloud & data', href: '/insights?topic=cloud-data' },
      { label: 'Playbooks', href: '/insights?topic=playbooks' },
    ],
  },
  playbooks: {
    heading: 'Free playbooks · no email',
    links: [
      {
        label: 'AI agent readiness',
        text: '24 questions to answer before you build',
        href: '/insights#ai-agent-readiness',
      },
      {
        label: 'Lead-response audit',
        text: 'How fast you answer — and what it costs',
        href: '/insights#lead-response-audit',
      },
      {
        label: 'Website rebuild brief',
        text: 'The one-page brief that keeps it on time',
        href: '/insights#website-rebuild-brief',
      },
    ],
  },
  latest: {
    heading: 'Latest',
    links: [
      {
        label: 'Missed calls are your most expensive leak',
        text: 'Growth · 7 min read',
        href: '/insights/missed-calls-most-expensive-leak',
      },
      {
        label: 'Chatbot, workflow or agent? A decision guide',
        text: 'AI & automation · 9 min read',
        href: '/insights/chatbot-workflow-or-agent',
      },
      {
        label: 'GEO in 2026: getting your brand into AI answers',
        text: 'Growth · 10 min read',
        href: '/insights/geo-ai-answers-2026',
      },
    ],
  },
  featured: {
    eyebrow: 'Featured · AI & automation',
    title: 'WhatsApp AI agents for SMEs: what it really costs to run one for a year',
    meta: '12 min read · Meera Iyer, Head of AI delivery',
    link: { label: 'Read the article', href: '/insights/whatsapp-ai-agent-cost-per-year' },
  },
  bottom: {
    tag: 'Search',
    text: 'Search 64 articles, guides and teardowns — each reviewed by an engineer who built the thing.',
    link: { label: 'Search', href: '/insights#search', srLabel: 'insights' },
    all: { label: 'View all insights', href: '/insights' },
  },
}

/**
 * Company mega menu — designed 2 Dec 2026 (design-assets/nav-menus-benchmark.md): one-line descriptions, a numbers
 * column and one call-to-action card. Copy from Figma About (58:11433), Dedicated teams and Contact.
 * DUMMY: the four numbers (same as the About page).
 */
export const companyMenu = {
  about: {
    heading: 'About us',
    href: '/about',
    links: [
      { label: 'Our story', text: 'Why we started, and where we are going', href: '/about#story' },
      {
        label: 'How we work',
        text: 'Six promises we put in every contract',
        href: '/about#how-we-work',
      },
      { label: 'Leadership', text: 'The people who lead your project', href: '/about#leadership' },
      { label: 'Offices', text: 'India, UAE and UK — in your time zone', href: '/about#offices' },
    ],
  },
  work: {
    heading: 'Work with us',
    links: [
      {
        label: 'Dedicated teams',
        text: 'Engineers who work only on your product',
        href: '/dedicated-teams',
      },
      { label: 'Careers', text: 'Small senior teams, real ownership', href: '/careers' },
      { label: 'Contact', text: 'A senior lead replies within one business day', href: '/contact' },
    ],
  },
  numbers: {
    heading: 'In numbers',
    items: [
      { value: '2019', label: 'founded' },
      { value: '60+', label: 'people, all in-house' },
      { value: '120+', label: 'projects delivered' },
      { value: '92%', label: 'clients still with us after 12 months' },
    ],
  },
  cta: {
    eyebrow: 'Free 15-min call',
    title: 'Small enough to care. Senior enough to deliver.',
    button: { label: 'Book a 15-min call', href: '/contact#book' },
  },
}

export const contactLink = { label: 'Contact', href: '/contact' }

export const headerCta = {
  label: 'Book a 15-min call',
  shortLabel: 'Book a call',
  href: '/contact#book',
}

export type FooterLink = { label: string; href: string; tag?: string }
export type FooterColumn = { heading: string; links: FooterLink[] }

export const footerColumns: FooterColumn[] = [
  {
    heading: 'AI solutions',
    links: [
      { label: 'AI agents', href: '/services/automate/ai-agent-development', tag: 'Trending' },
      { label: 'Voice AI agents', href: '/services/automate/voice-ai-agents', tag: 'Trending' },
      {
        label: 'Generative AI',
        href: '/services/automate/generative-ai-development',
        tag: 'Trending',
      },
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
      { label: 'Healthcare', href: '/industries/healthcare-clinics' },
      { label: 'Manufacturing & export', href: '/industries/manufacturing-export' },
      { label: 'Education', href: '/industries/education-coaching' },
      { label: 'E-commerce & D2C', href: '/industries/e-commerce-d2c' },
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
