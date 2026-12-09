/**
 * Service detail copy — template from Figma "Service detail — Desktop 1440 (AI agent development)" (26:4053).
 * AI agent development mirrors Figma word for word (except the WhatsApp/case/guide links, which point at our real routes).
 * The other 35 services are drafts: `draftService()` fills the same template with each service's own copy
 * (src/content/service-copy/*.ts — no invented numbers, client names or quotes), its row on the engine hub and a
 * per-engine pack below for the shared parts (CTA, pills). Business sign-off still needed — logged in
 * docs/generated/dummy-data-register.md. Names, slugs and URLs come from service-catalogue.ts.
 */
import { engineHubs } from './engine-hubs'
import { serviceCopy } from './service-copy'
import { engines, type Engine, type EngineKey } from './service-catalogue'

export type FactIcon = 'clock' | 'blocks' | 'shield'
export type DeliverableIcon = 'target' | 'support' | 'phone' | 'clipboard' | 'blocks' | 'shield' | 'code' | 'chart' | 'rocket' | 'search'
export type StepIcon = 'search' | 'settings' | 'rocket' | 'trending'
export type IndustryKey = 'realEstate' | 'healthcare' | 'ecommerce' | 'education' | 'manufacturing' | 'professional'
export type Img = { src: string; alt: string; width: number; height: number }

export type ServiceDetail = {
  category: string
  title: string
  intro: string
  heroImage: Img
  secondaryCta: { label: string; href: string }
  stats: { value: string; label: string }[]
  quickAnswer: { question: string; answer: string; facts: { icon: FactIcon; label: string; value: string }[] }
  deliverables: { title: string; intro: string; items: { icon: DeliverableIcon; title: string; text: string }[] }
  useCases: { title: string; intro: string; items: Record<IndustryKey, string[]>; linkNoun: string }
  process: {
    title: string
    intro: string
    steps: { when: string; title: string; text: string; icon: StepIcon; signOff: string }[]
    /** Annotated product evidence ("Type: Chat — swap per service" in Figma). Only drawn when present. */
    proof?: ChatProof
  }
  results: { title: string; intro: string; cta: { title: string; text: string; label: string; href: string } }
  reviewsTitle: string
  stack: { title: string; intro: string; items: string[] }
  cost: { drivers: { title: string; text: string }[]; note: string }
  fit: { good: string[]; notFit: string[] }
  faq: { title: string; items: { q: string; a: string }[] }
  related: {
    title: string
    intro: string
    combo: { title: string; text: string; pills: { icon: 'bot' | 'message' | 'blocks' | 'phone' | 'megaphone' | 'code' | 'chart'; label: string }[] }
    services: { engine: EngineKey; slug: string; text: string }[]
    guides: { minutes: number; title: string; href: string }[]
  }
}

export type ChatProof = {
  eyebrow: string
  title: string
  callouts: { title: string; text: string }[]
  header: { name: string; status: string }
  messages: { from: 'customer' | 'agent'; text: string; meta: string }[]
  events: string[]
}

/**
 * Services whose page may show proof: the case cards, the result chip on each industry card, client reviews and the
 * rating line. Only pages with real, approved cases belong here. AI agent development keeps the Figma layout
 * (its proof is still DUMMY — see the register); the drafted services show none until real cases exist.
 */
export const SERVICES_WITH_PROOF = new Set(['automate/ai-agent-development'])

/** Same on every service page (Figma: "Updated 30 Nov 2026 · Reviewed by Arjun Mehta, Co-founder"). */
export const serviceDetailMeta = { updated: { iso: '2026-11-30', label: '30 Nov 2026' }, reviewer: 'Arjun Mehta, Co-founder' }

/** Section 4 cards. Photos: Figma image library v2 (Pexels) — see assets/IMAGE-SOURCES.md, keys I_RE … I_PS. */
export const industries: { key: IndustryKey; name: string; noun: string; href: string; result: string; image: Img }[] = [
  {
    key: 'realEstate',
    name: 'Real estate',
    noun: 'real estate',
    href: '/industries/real-estate',
    result: '3.4× listing visits',
    image: { src: '/images/industries/real-estate.jpg', alt: 'Apartment building with balconies in warm evening light', width: 1800, height: 1200 },
  },
  {
    key: 'healthcare',
    name: 'Healthcare & clinics',
    noun: 'healthcare',
    href: '/industries/healthcare-clinics',
    result: '−62% no-shows',
    image: { src: '/images/industries/healthcare.jpg', alt: 'Bright clinic waiting area with reception desk and chairs', width: 1800, height: 1200 },
  },
  {
    key: 'ecommerce',
    name: 'E-commerce & D2C',
    noun: 'e-commerce',
    href: '/industries/e-commerce-d2c',
    result: '2× orders',
    image: { src: '/images/industries/ecommerce.jpg', alt: 'Packed cardboard boxes and tags for online orders', width: 1800, height: 1195 },
  },
  {
    key: 'education',
    name: 'Education & coaching',
    noun: 'education',
    href: '/industries/education-coaching',
    result: '+38% enrolments',
    image: { src: '/images/industries/education.jpg', alt: 'Letter tiles spelling “learn languages online” beside a laptop and phone', width: 1800, height: 1200 },
  },
  {
    key: 'manufacturing',
    name: 'Manufacturing & export',
    noun: 'manufacturing',
    href: '/industries/manufacturing-export',
    result: '$1.2M pipeline',
    image: { src: '/images/industries/manufacturing.jpg', alt: 'Industrial plant with tanks, pipes and steel walkways', width: 1800, height: 1200 },
  },
  {
    key: 'professional',
    name: 'Professional services',
    noun: 'professional services',
    href: '/industries/professional-services',
    result: '−50% admin time',
    image: { src: '/images/industries/professional-services.jpg', alt: 'Desk with a framed certificate, documents and a scales-of-justice statue', width: 1800, height: 1202 },
  },
]

/** Section 6. DUMMY cases (same three on every service until the Cases collection exists). */
export const caseResults: {
  industry: string
  region: string
  metrics: { value: string; label: string }[]
  title: string
  href: string
  image: Img
}[] = [
  {
    industry: 'Real estate',
    region: 'UAE',
    metrics: [
      { value: '3.4×', label: 'more listing visits in 60 days' },
      { value: '<5s', label: 'first reply to every lead' },
    ],
    title: 'How a property brokerage stopped losing portal leads with WhatsApp AI',
    href: '/work/northpeak-realty',
    image: { src: '/images/home/case-real-estate.jpg', alt: 'Bright furnished show-apartment living room with a blue sofa', width: 1800, height: 1201 },
  },
  {
    industry: 'Healthcare',
    region: 'India',
    metrics: [
      { value: '-62%', label: 'appointment no-shows' },
      { value: '2,400', label: 'bookings a month, automated' },
    ],
    title: 'An AI booking assistant and reminders for a multi-location clinic group',
    href: '/work/helix-health',
    image: { src: '/images/cases/helix-health.jpg', alt: 'Modern medical centre reception with curved white columns', width: 1800, height: 1202 },
  },
  {
    industry: 'Manufacturing',
    region: 'Italy',
    metrics: [
      { value: '$1.2M', label: 'export pipeline in 6 months' },
      { value: '−41%', label: 'cost per qualified lead' },
    ],
    title: 'B2B lead generation and CRM automation for an industrial exporter',
    href: '/work' /* LAUNCH CHECK: no atlas-export case page yet */,
    image: { src: '/images/cases/industrial-exporter.jpg', alt: 'Close-up of industrial steel machinery', width: 1800, height: 1200 },
  },
]

/** Section 7 — same comparison on every service (Figma 26:6260). */
export const whyGrowthpilot = {
  title: 'One senior team. No hand-offs.',
  intro: 'Most agencies sell with seniors and deliver with juniors, across three vendors. Here is what changes with us.',
  rows: [
    { icon: 'users', topic: 'Who builds it', typical: 'Juniors you meet after the sales call', us: 'The senior team you met on day one' },
    { icon: 'blocks', topic: 'Vendors to manage', typical: 'Three: web, ads and automation', us: 'One team for everything' },
    { icon: 'code', topic: 'Who owns code & data', typical: 'The agency — often locked in', us: 'You, from day one' },
    { icon: 'shield', topic: 'Your data', typical: 'Unclear where it goes', us: 'NDA first, never used to train AI' },
    { icon: 'chart', topic: 'Reporting', typical: 'Clicks and impressions', us: 'Weekly update + monthly ROI review' },
    { icon: 'clock', topic: 'After launch', typical: 'Paid support from day one', us: '30 days of free support' },
  ] as const,
  rating: { score: '4.9 ★ average client rating', detail: '120+ projects · 9 countries' },
}

/** Section 8. DUMMY placeholder reviews + stock faces (CC0, StockSnap) — replace with verified reviews. */
export const serviceReviews = [
  {
    source: 'Clutch',
    quote: 'The AI booking assistant cut our no-shows by more than half.',
    name: 'Dr. Rahul K.',
    role: 'Director, clinic group · India',
    avatar: null,
  },
  {
    source: 'G2',
    quote: 'Clear scope, weekly updates and real numbers in every report.',
    name: 'Lena T.',
    role: 'Head of Marketing, SaaS · Berlin',
    avatar: '/images/avatars/lena.jpg',
  },
  {
    source: 'Google',
    quote: 'Their n8n workflows replaced hours of manual data entry every day.',
    name: 'Aisha P.',
    role: 'Operations lead · Singapore',
    avatar: '/images/avatars/aisha.jpg',
  },
] as const

/** Section 10 — engagement models (Figma 26:4433), same on every service. */
export const engagements = {
  title: 'Pick how we work together.',
  intro: 'No public price list. Every engagement starts with a free 15-min call and a written scope you approve first.',
  models: [
    {
      icon: 'rocket',
      kicker: 'Fixed scope',
      name: 'Project',
      text: 'Best for a new website, app or AI agent with a clear brief.',
      includes: ['Fixed scope, timeline and quote', 'Pay by milestone, not upfront', '30 days of free support after launch'],
      length: 'Typical length: 4–12 weeks',
    },
    {
      icon: 'trending',
      kicker: 'Monthly retainer',
      name: 'Growth partner',
      text: 'Best for ongoing ads, SEO, content and automation.',
      includes: ['One team for marketing and automation', 'Monthly report tied to revenue', 'Cancel with 30 days’ notice'],
      length: 'Typical length: 3+ months',
      featured: true,
      badge: 'Most chosen',
    },
    {
      icon: 'users',
      kicker: 'Dedicated team',
      name: 'AI & dev team',
      text: 'Best for product teams that need extra engineers fast.',
      includes: ['AI, web and mobile engineers', 'Works in your tools and time zone', 'Scale up or down every month'],
      length: 'Typical start: within 7 days',
    },
  ] as const,
  costTitle: 'What decides the cost',
  costIntro: 'No hidden fees. Your quote lists every item.',
  cta: { label: 'Find my best fit — free 15-min call', href: '/contact#book', note: 'Not sure? We’ll recommend one on the call.' },
}

/** Pre-filled WhatsApp chat (Figma: "WhatsApp option (wa.me link, pre-filled message)"). Number = fact-sheet placeholder. */
export const whatsappHref = (serviceName: string) =>
  `https://wa.me/910000000000?text=${encodeURIComponent(`Hi, I'd like to talk about ${serviceName}.`)}`

// ---------------------------------------------------------------------------------------------------------------
// AI agent development — real copy from Figma.
// ---------------------------------------------------------------------------------------------------------------

const aiAgentDevelopment: ServiceDetail = {
  category: 'AI solutions',
  title: 'AI agent development that answers, qualifies and books — 24/7.',
  intro:
    'We build AI agents trained on your data that reply to every lead in seconds, update your CRM and book meetings, on your website, WhatsApp and phone.',
  heroImage: {
    src: '/images/services/ai-agent-development.jpg',
    alt: 'Smartphone on a wooden desk showing an AI chat assistant',
    width: 1800,
    height: 1200,
  },
  secondaryCta: { label: 'See AI agent case studies', href: '/work?service=ai-agent-development' },
  stats: [
    { value: '<5 sec', label: 'first reply to every lead' },
    { value: '24/7', label: 'answers in 30+ languages' },
    { value: '−41%', label: 'cost per qualified lead' },
  ],
  quickAnswer: {
    question: 'What is AI agent development?',
    answer:
      'It is building AI software that reads your customers’ messages, answers from your own data and then acts — qualifies the lead, updates your CRM and books the meeting — while a human stays in control.',
    facts: [
      { icon: 'clock', label: 'Live in', value: '3–5 weeks · demo in week 2' },
      { icon: 'blocks', label: 'Works on', value: 'Website, WhatsApp, Instagram, phone' },
      { icon: 'shield', label: 'Cost', value: 'Fixed quote after a free 15-min call' },
    ],
  },
  deliverables: {
    title: 'AI agents for every part of your funnel.',
    intro:
      'Each agent is trained on your documents, connected to your tools and watched by a human. You approve every reply flow before it goes live.',
    items: [
      { icon: 'target', title: 'Sales & lead agents', text: 'Reply to every enquiry in seconds, ask the right questions and score intent before a human calls.' },
      { icon: 'support', title: 'Support agents', text: 'Answer FAQs, order and booking questions from your docs, and hand off to your team when needed.' },
      { icon: 'phone', title: 'Voice & booking agents', text: 'Pick up calls, book appointments into your calendar and send reminders that cut no-shows.' },
      { icon: 'clipboard', title: 'Back-office agents', text: 'Update CRM records, draft quotes and move data between your apps without copy-paste.' },
      { icon: 'blocks', title: 'Integrations', text: 'WhatsApp, website chat, HubSpot, Zoho, Salesforce, Google Calendar, Shopify and more.' },
      { icon: 'shield', title: 'Guardrails & monitoring', text: 'Human approval, safe answers only from your data, weekly quality reviews and full logs.' },
    ],
  },
  useCases: {
    title: 'AI agents built for your industry.',
    intro: 'The same AI agent, trained for how your industry sells and serves. Pick yours to see the full playbook.',
    linkNoun: 'agents',
    items: {
      realEstate: ['Lead qualifier on WhatsApp', 'Viewing scheduler', 'Listing description writer'],
      healthcare: ['Appointment booking agent', 'Reminder and rebooking agent', 'Patient FAQ assistant'],
      ecommerce: ['Order-status and returns agent', 'Cart-recovery on WhatsApp', 'Product advisor chat'],
      education: ['Admission enquiry agent', 'Counsellor booking agent', 'Fee and course FAQ bot'],
      manufacturing: ['RFQ and quote agent', 'Distributor follow-up agent', 'Order-tracking assistant'],
      professional: ['Client intake agent', 'Meeting booking agent', 'Document Q&A assistant'],
    },
  },
  process: {
    title: 'From first call to a live agent in 5 weeks.',
    intro: 'One team scopes, builds, tests and trains your staff. You see a working demo in week 2.',
    steps: [
      { when: 'Week 1', title: 'Discover', text: 'Free call, audit and 90-day roadmap', icon: 'search', signOff: 'the 90-day roadmap' },
      { when: 'Weeks 2–4', title: 'Set up', text: 'Website, AI chatbot, CRM and tracking', icon: 'settings', signOff: 'every answer before launch' },
      { when: 'Week 5', title: 'Go live', text: 'Ads live, automations on, team trained', icon: 'rocket', signOff: 'go-live on real traffic' },
      { when: 'Month 2+', title: 'Optimise', text: 'Weekly optimisation and monthly ROI review', icon: 'trending', signOff: 'the monthly report' },
    ],
    proof: {
      eyebrow: 'What a live conversation looks like',
      title: 'One real chat, start to finish — in under a minute.',
      callouts: [
        { title: 'Replies in 4 seconds', text: 'Answers from the live listing feed — price, size, availability.' },
        { title: 'Qualifies without a form', text: 'Asks budget, area and timeline in plain conversation and scores intent.' },
        { title: 'Books and logs', text: 'Viewing booked with a map pin, contact and chat saved to the CRM, agent alerted.' },
      ],
      header: { name: 'Northpeak Realty · AI agent', status: 'Online 24/7 on WhatsApp' },
      messages: [
        { from: 'customer', text: 'Hi, is the 3-bed flat in Marina still available?', meta: '10:42' },
        { from: 'agent', text: 'Yes, it is! Are you buying to live in or to invest?', meta: '10:42 · replied in 4 sec' },
        { from: 'customer', text: 'To live in. Can I see it this weekend?', meta: '10:43' },
        { from: 'agent', text: 'Booked ✓ Saturday, 11:00 AM. I sent you the location and a reminder.', meta: '10:43' },
      ],
      events: ['Lead score 92/100', 'Added to HubSpot', 'Viewing booked'],
    },
  },
  results: {
    title: 'AI agents already working for clients.',
    intro: 'Real projects, real numbers. Each case study shows the problem, the agent we built and what changed.',
    cta: {
      title: 'See a free demo built on your own FAQs.',
      text: 'Send us 20 real customer questions. In 7 days you test a working agent — free, no commitment.',
      label: 'Get my free 7-day demo',
      href: '/contact?topic=ai-agent-demo#contact-form',
    },
  },
  reviewsTitle: 'Clients on our AI agents.',
  stack: {
    title: 'Best models. Your tools.',
    intro: 'We pick the right model for each job and connect it to the software you already use.',
    items: ['OpenAI', 'Anthropic', 'Gemini', 'Meta', 'n8n', 'Make', 'Zapier', 'WhatsApp', 'HubSpot', 'Salesforce', 'Shopify', 'AWS'],
  },
  cost: {
    drivers: [
      { title: 'Channels', text: 'Website, WhatsApp, Instagram or phone' },
      { title: 'Integrations', text: 'CRM, calendar, store, ERP' },
      { title: 'Languages', text: 'How many your customers use' },
      { title: 'Volume', text: 'Conversations per month' },
      { title: 'Custom logic', text: 'Approvals, quotes, special rules' },
    ],
    note: 'AI model usage and WhatsApp (Meta) message fees are billed at cost and shown separately, so you always know what goes to the platforms.',
  },
  fit: {
    good: [
      'You get 50+ enquiries a month and replies are slow',
      'Your team repeats the same answers every day',
      'You can name one number to move in 90 days',
    ],
    notFit: [
      'Under 50 enquiries a month → start with a simple WhatsApp workflow',
      'No clear process yet → a 1-week readiness check first',
      'You need it live in days → our ready-made solution, not a custom build',
    ],
  },
  faq: {
    title: 'AI agents: questions we hear most.',
    // Figma only writes the first answer; the rest are DUMMY drafts that follow the fact sheet.
    items: [
      {
        q: 'What is an AI agent, and how is it different from a chatbot?',
        a: 'A chatbot answers questions. An AI agent also takes action: it qualifies a lead, updates your CRM, books a meeting or sends a quote, following rules you approve.',
      },
      {
        q: 'How long does it take to build an AI agent?',
        a: 'Most agents go live in 3–5 weeks. You test a working demo in week 2, and nothing reaches customers until you have approved every reply flow.',
      },
      {
        q: 'Will the agent make things up?',
        a: 'No. It answers only from the documents and data you approve, says so when it does not know, and hands the conversation to your team. We review its answers every week.',
      },
      {
        q: 'Which channels can the agent work on?',
        a: 'Your website chat, WhatsApp, Instagram and phone. One agent can serve all of them and log every conversation in the same CRM.',
      },
      {
        q: 'How much does an AI agent cost?',
        a: 'It depends on channels, integrations, languages, volume and custom logic. You get a fixed quote after a free 15-minute call, with every item listed.',
      },
      {
        q: 'Is my business data safe?',
        a: 'Yes. We sign an NDA before you share anything, you own the code, data and accounts, and your data is never used to train AI models.',
      },
      {
        q: 'Are WhatsApp and AI platform fees included?',
        a: 'No. AI model usage and WhatsApp (Meta) message fees are billed at cost and shown separately on your invoice, so you always see what goes to the platforms.',
      },
    ],
  },
  related: {
    title: 'Get more from your AI agent.',
    intro: 'Most clients combine two or three services. One team plans, builds and runs them together.',
    combo: {
      title: 'AI agent + WhatsApp AI + CRM automation',
      text: 'Live together in 5 weeks, run by one team — no hand-offs between vendors.',
      pills: [
        { icon: 'bot', label: 'Agent' },
        { icon: 'message', label: 'WhatsApp' },
        { icon: 'blocks', label: 'CRM' },
      ],
    },
    services: [
      { engine: 'automate', slug: 'voice-ai-agents', text: 'Your agent handles chats — Voice AI picks up every call.' },
      { engine: 'automate', slug: 'whatsapp-ai-chatbot', text: 'Reply to leads on the app they already use every day.' },
      { engine: 'automate', slug: 'workflow-automation', text: 'Connect your CRM, sheets and apps with n8n and Make.' },
      { engine: 'grow', slug: 'performance-marketing', text: 'Ads bring the leads — your agent turns them into bookings.' },
    ],
    // LAUNCH CHECK: Insights articles are not built yet — these 404 until they exist (Figma links /blog/*).
    guides: [
      { minutes: 9, title: 'Chatbot, workflow or agent? A decision guide', href: '/insights/chatbot-workflow-or-agent' },
      { minutes: 12, title: 'What a WhatsApp AI agent costs for a year', href: '/insights/whatsapp-ai-agent-cost-per-year' },
      { minutes: 11, title: 'UK GDPR, DPDP and PDPL for chat assistants', href: '/insights/chat-assistant-privacy-map' },
    ],
  },
}

// ---------------------------------------------------------------------------------------------------------------
// DUMMY drafts for the other 35 services.
// ---------------------------------------------------------------------------------------------------------------

type EnginePack = {
  category: string
  titleTail: string
  deliverables: ServiceDetail['deliverables']['items']
  useCases: Record<IndustryKey, string[]>
  linkNoun: string
  stack: string[]
  cost: ServiceDetail['cost']
  fit: ServiceDetail['fit']
  comboPills: ServiceDetail['related']['combo']['pills']
  crossLink: { engine: EngineKey; slug: string; text: string }
  cta: ServiceDetail['results']['cta']
}

const packs: Record<EngineKey, EnginePack> = {
  build: {
    category: 'Web & software',
    titleTail: 'your customers actually use.',
    deliverables: [
      { icon: 'search', title: 'Discovery & scope', text: 'Workshops, user flows and a written scope with a fixed quote before any build starts.' },
      { icon: 'target', title: 'UX & interface design', text: 'Clickable prototypes tested with real users, built on a design system you keep.' },
      { icon: 'code', title: 'Engineering', text: 'Clean, reviewed code on a modern stack, shipped in small releases you can see every week.' },
      { icon: 'blocks', title: 'Integrations', text: 'Payments, CRM, ERP, maps, WhatsApp and any API your business already relies on.' },
      { icon: 'shield', title: 'Testing & security', text: 'Automated tests, accessibility checks and a security review before every release.' },
      { icon: 'rocket', title: 'Launch & handover', text: 'Go-live plan, training, documentation and full access to the code and accounts.' },
    ],
    useCases: {
      realEstate: ['Listing website with search', 'Agent and lead portal', 'Viewing booking flow'],
      healthcare: ['Clinic website with booking', 'Patient app', 'Staff scheduling tool'],
      ecommerce: ['Fast online store', 'Subscription checkout', 'Order and stock dashboard'],
      education: ['Course website and enrolment', 'Learning portal', 'Fee and admin system'],
      manufacturing: ['B2B catalogue and RFQ portal', 'Dealer ordering app', 'Production dashboard'],
      professional: ['Service website', 'Client portal', 'Billing and time tool'],
    },
    linkNoun: 'projects',
    stack: ['Next.js', 'React', 'React Native', 'Flutter', 'Node.js', 'Laravel', 'Shopify', 'WooCommerce', 'Figma', 'Playwright', 'Vercel', 'AWS'],
    cost: {
      drivers: [
        { title: 'Scope', text: 'Pages, screens and user roles' },
        { title: 'Integrations', text: 'Payments, CRM, ERP, APIs' },
        { title: 'Platforms', text: 'Web, iOS, Android or all three' },
        { title: 'Content', text: 'Copy, photos and migration' },
        { title: 'Custom logic', text: 'Workflows, rules and reports' },
      ],
      note: 'Hosting, app-store and third-party licence fees are billed at cost and shown separately, in your own accounts.',
    },
    fit: {
      good: ['You know the problem the product must solve', 'You want to own the code and accounts', 'You can give feedback every week'],
      notFit: [
        'Only need a one-page site → start with a template, not a custom build',
        'No budget for upkeep yet → plan hosting and maintenance first',
        'The idea is still unclear → a 1-week discovery sprint first',
      ],
    },
    comboPills: [
      { icon: 'code', label: 'Build' },
      { icon: 'megaphone', label: 'Grow' },
      { icon: 'chart', label: 'Analytics' },
    ],
    crossLink: { engine: 'grow', slug: 'seo', text: 'A new site needs traffic — SEO brings buyers who are already searching.' },
    cta: {
      title: 'Get a free review of your current site or app.',
      text: 'Share a link. In 3 days you get the top fixes for speed, UX and conversion — free, no commitment.',
      label: 'Get my free review',
      href: '/contact?topic=website-review#contact-form',
    },
  },
  grow: {
    category: 'Marketing',
    titleTail: 'that brings qualified buyers.',
    deliverables: [
      { icon: 'search', title: 'Audit & plan', text: 'A full audit of channels, tracking and funnel, with one number to move in 90 days.' },
      { icon: 'target', title: 'Campaigns', text: 'Ads, content and offers built for the buyers you want, tested every week.' },
      { icon: 'support', title: 'Creative & copy', text: 'Ad creative, landing pages and messages written for how your customers decide.' },
      { icon: 'chart', title: 'Tracking & reporting', text: 'GA4, conversion tracking and a live dashboard tied to leads and revenue.' },
      { icon: 'blocks', title: 'CRM connection', text: 'Every lead lands in your CRM with its source, so you see what pays back.' },
      { icon: 'shield', title: 'Budget guardrails', text: 'Spend caps, weekly reviews and clear rules for when to scale or stop.' },
    ],
    useCases: {
      realEstate: ['Project launch campaigns', 'Portal-lead follow-up', 'Local search visibility'],
      healthcare: ['Appointment campaigns', 'Doctor and clinic SEO', 'Review generation'],
      ecommerce: ['Shopping and catalogue ads', 'Email and WhatsApp flows', 'Conversion fixes'],
      education: ['Admission season campaigns', 'Course landing pages', 'Lead nurturing'],
      manufacturing: ['B2B lead generation', 'Export market SEO', 'LinkedIn outreach'],
      professional: ['Thought-leadership content', 'Search ads for services', 'Referral campaigns'],
    },
    linkNoun: 'campaigns',
    stack: ['Google Ads', 'Meta Ads', 'LinkedIn Ads', 'GA4', 'Search Console', 'Semrush', 'HubSpot', 'Klaviyo', 'WhatsApp', 'Hotjar', 'Looker Studio', 'Webflow'],
    cost: {
      drivers: [
        { title: 'Channels', text: 'Search, social, email or WhatsApp' },
        { title: 'Markets', text: 'Countries and languages' },
        { title: 'Content', text: 'Creative and pages per month' },
        { title: 'Tracking', text: 'Set-up needed before launch' },
        { title: 'Reporting', text: 'Dashboards and review rhythm' },
      ],
      note: 'Ad spend is paid directly to Google, Meta or LinkedIn from your own accounts and is never marked up.',
    },
    fit: {
      good: ['Your offer already sells to some customers', 'You can respond to new leads within a day', 'You can name one number to move in 90 days'],
      notFit: [
        'No website that converts yet → fix the site before paying for traffic',
        'Under $500 a month to spend → start with SEO and content',
        'You need results this week → no honest channel works that fast',
      ],
    },
    comboPills: [
      { icon: 'megaphone', label: 'Ads' },
      { icon: 'chart', label: 'Tracking' },
      { icon: 'message', label: 'WhatsApp' },
    ],
    crossLink: { engine: 'automate', slug: 'whatsapp-ai-chatbot', text: 'Ads bring the leads — a WhatsApp AI replies to every one in seconds.' },
    cta: {
      title: 'Get a free audit of your funnel.',
      text: 'Share your ad and analytics access. In 5 days you get the three biggest leaks — free, no commitment.',
      label: 'Get my free funnel audit',
      href: '/contact?topic=funnel-audit#contact-form',
    },
  },
  automate: {
    category: 'AI solutions',
    titleTail: 'that does the repetitive work — 24/7.',
    deliverables: aiAgentDevelopment.deliverables.items,
    useCases: aiAgentDevelopment.useCases.items,
    linkNoun: 'agents',
    stack: aiAgentDevelopment.stack.items,
    cost: aiAgentDevelopment.cost,
    fit: aiAgentDevelopment.fit,
    comboPills: aiAgentDevelopment.related.combo.pills,
    crossLink: { engine: 'grow', slug: 'performance-marketing', text: 'Ads bring the leads — automation turns them into bookings.' },
    cta: aiAgentDevelopment.results.cta,
  },
  scale: {
    category: 'Cloud & data',
    titleTail: 'that keeps everything fast and secure.',
    deliverables: [
      { icon: 'search', title: 'Assessment', text: 'A review of your current set-up, costs and risks, with a written plan and quote.' },
      { icon: 'blocks', title: 'Architecture', text: 'A design that fits your traffic, data and budget, documented and agreed before build.' },
      { icon: 'code', title: 'Infrastructure as code', text: 'Repeatable environments with Terraform and CI/CD, so changes are safe and reviewed.' },
      { icon: 'chart', title: 'Monitoring & dashboards', text: 'Uptime, cost and performance alerts plus live dashboards your team understands.' },
      { icon: 'shield', title: 'Security & compliance', text: 'Access control, backups, encryption and audit trails aligned to your market’s rules.' },
      { icon: 'support', title: 'Support & handover', text: 'Runbooks, training and an on-call option — with full access to every account.' },
    ],
    useCases: {
      realEstate: ['Listing data pipeline', 'Lead and sales dashboards', 'Secure document storage'],
      healthcare: ['Compliant patient-data hosting', 'Booking system uptime', 'Clinic performance reports'],
      ecommerce: ['Sale-day scaling', 'Order and stock data sync', 'Revenue dashboards'],
      education: ['Exam-season scaling', 'Student data warehouse', 'Enrolment reports'],
      manufacturing: ['ERP and CRM integration', 'Production data platform', 'Export sales dashboards'],
      professional: ['Secure client file storage', 'Billing data integration', 'Utilisation reports'],
    },
    linkNoun: 'projects',
    stack: ['AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'Snowflake', 'BigQuery', 'Power BI', 'Looker Studio', 'Datadog'],
    cost: {
      drivers: [
        { title: 'Environments', text: 'Production, staging, development' },
        { title: 'Data volume', text: 'Storage, traffic and sources' },
        { title: 'Integrations', text: 'Apps and APIs to connect' },
        { title: 'Compliance', text: 'Rules your market requires' },
        { title: 'Support level', text: 'Business hours or 24/7' },
      ],
      note: 'Cloud and licence fees are paid from your own accounts at cost; we never resell them with a margin.',
    },
    fit: {
      good: ['Your product already has real users', 'Downtime or slow pages cost you money', 'You want clear monthly cloud costs'],
      notFit: [
        'Still validating the idea → simple managed hosting is enough for now',
        'No one to own the system → start with managed support',
        'Need a quick fix only → a one-off health check first',
      ],
    },
    comboPills: [
      { icon: 'blocks', label: 'Cloud' },
      { icon: 'code', label: 'DevOps' },
      { icon: 'chart', label: 'Data' },
    ],
    crossLink: { engine: 'automate', slug: 'ai-governance-agentops', text: 'Running AI in production? Add monitoring, guardrails and audit trails.' },
    cta: {
      title: 'Get a free health check of your cloud.',
      text: 'Give us read-only access. In 5 days you get the top risks and savings — free, no commitment.',
      label: 'Get my free health check',
      href: '/contact?topic=cloud-health-check#contact-form',
    },
  },
}

/** "Website development" → "website development", but keeps "AI …", "DevOps …", "Google & Meta ads". */
export const inSentence = (name: string) => {
  const first = name.split(' ')[0]
  return /^[A-Z][a-z-]+$/.test(first) && first !== 'Google' ? name.charAt(0).toLowerCase() + name.slice(1) : name
}

function draftService(engine: Engine, name: string, slug: string): ServiceDetail {
  const pack = packs[engine.key]
  const hub = engineHubs[engine.key]
  const row = hub.services.groups.flatMap((g) => g.items).find((i) => i.slug === slug)
  const does = row?.does ?? engine.summary
  const firstVersion = row?.firstVersion ?? '4–8 wks'
  const youGet = row?.youGet ?? 'A written scope and plan'
  const lower = inSentence(name)
  const siblings = engine.services.filter((s) => s.slug !== slug).slice(0, 3)
  const weeks = firstVersion.replace('wks', 'weeks').replace('wk', 'week')
  const copy = serviceCopy[engine.key][slug]
  if (copy) return fromCopy(engine, name, slug, copy, { pack, hub, weeks, youGet })

  return {
    category: pack.category,
    title: `${name} ${pack.titleTail}`,
    intro: `${does} One senior team plans, builds and runs it, and you approve every step before it goes live.`,
    heroImage: hub.heroImage,
    secondaryCta: { label: 'See case studies', href: `/work?service=${slug}` },
    stats: hub.stats,
    quickAnswer: {
      question: `What is ${lower}?`,
      answer: `${does} It is planned around one number you want to move, built by one senior team and handed over with full access to code, data and accounts. A first version is usually ready in ${weeks}.`,
      facts: [
        { icon: 'clock', label: 'Live in', value: weeks },
        { icon: 'blocks', label: 'You get', value: youGet },
        { icon: 'shield', label: 'Cost', value: 'Fixed quote after a free 15-min call' },
      ],
    },
    deliverables: {
      title: 'Everything you need, from one team.',
      intro: 'Each piece is scoped in writing, built by the people you meet on day one and approved by you before launch.',
      items: pack.deliverables,
    },
    useCases: {
      title: 'Built for how your industry works.',
      intro: 'The same team, tuned for how your industry sells and serves. Pick yours to see the full playbook.',
      linkNoun: pack.linkNoun,
      items: pack.useCases,
    },
    process: {
      title: `From first call to launch in ${weeks}.`,
      intro: 'One team scopes, builds, tests and trains your staff. You see working progress every week.',
      steps: aiAgentDevelopment.process.steps,
    },
    results: {
      title: 'Results clients already see.',
      intro: 'Real projects, real numbers. Each case study shows the problem, what we built and what changed.',
      cta: pack.cta,
    },
    reviewsTitle: 'What clients say.',
    stack: { title: 'Proven tools. Your accounts.', intro: 'We pick the right tool for each job and connect it to the software you already use.', items: pack.stack },
    cost: pack.cost,
    fit: pack.fit,
    faq: {
      title: `${name}: questions we hear most.`,
      items: [
        { q: `What does ${lower} include?`, a: `${does} You get ${youGet.charAt(0).toLowerCase() + youGet.slice(1)}, plus testing, training and 30 days of free support after launch.` },
        { q: `How long does ${lower} take?`, a: `A first version is usually ready in ${weeks}. You see progress every week and sign off each stage before the next one starts.` },
        { q: `How much does ${lower} cost?`, a: 'It depends on scope, integrations and support. You get a fixed quote after a free 15-minute call, with every item listed.' },
        { q: 'Who owns the work when it is done?', a: 'You do. The code, data and accounts are yours from day one, and we hand over full documentation.' },
        { q: 'Is my business data safe?', a: 'Yes. We sign an NDA before you share anything, and your data is never used to train AI models.' },
      ],
    },
    related: {
      title: 'Get more from one team.',
      intro: 'Most clients combine two or three services. One team plans, builds and runs them together.',
      combo: {
        title: [name, ...siblings.slice(0, 2).map((s) => s.name)].join(' + '),
        text: 'Planned together and run by one team — no hand-offs between vendors.',
        pills: pack.comboPills,
      },
      services: [
        ...siblings.map((s) => ({
          engine: engine.key,
          slug: s.slug,
          text: hub.services.groups.flatMap((g) => g.items).find((i) => i.slug === s.slug)?.does ?? engine.summary,
        })),
        pack.crossLink,
      ],
      guides: [],
    },
  }
}

/** A drafted service with its own copy (service-copy/*.ts); shared parts come from the engine pack and hub. */
function fromCopy(
  engine: Engine,
  name: string,
  slug: string,
  c: import('./service-copy').ServiceCopy,
  ctx: { pack: EnginePack; hub: (typeof engineHubs)[EngineKey]; weeks: string; youGet: string },
): ServiceDetail {
  const lower = inSentence(name)
  return {
    category: ctx.pack.category,
    title: c.title,
    intro: c.intro,
    heroImage: ctx.hub.heroImage,
    // Fixed label: built from the service name it ran past the screen edge on phones (e.g. "search engine optimisation").
    secondaryCta: { label: 'See how we deliver', href: '#delivery' },
    stats: c.stats,
    quickAnswer: {
      question: `What is ${lower}?`,
      answer: c.answer,
      facts: [
        { icon: 'clock', label: 'First version', value: ctx.weeks },
        { icon: 'blocks', label: 'You get', value: ctx.youGet },
        { icon: 'shield', label: 'Cost', value: 'Fixed quote after a free 15-min call' },
      ],
    },
    deliverables: c.deliverables,
    useCases: { ...c.useCases, linkNoun: ctx.pack.linkNoun },
    process: { title: c.process.title, intro: c.process.intro, steps: c.process.steps },
    results: {
      title: 'Results clients already see.',
      intro: 'Real projects, real numbers. Each case study shows the problem, what we built and what changed.',
      cta: ctx.pack.cta,
    },
    reviewsTitle: 'What clients say.',
    stack: { title: 'Proven tools. Your accounts.', intro: 'We pick the right tool for each job and connect it to the software you already use.', items: c.stack },
    cost: c.cost,
    fit: c.fit,
    faq: { title: `${name}: questions we hear most.`, items: c.faq },
    related: {
      title: 'Get more from one team.',
      intro: 'Most clients combine two or three services. One team plans, builds and runs them together.',
      combo: { ...c.combo, pills: ctx.pack.comboPills },
      services: c.related,
      guides: [],
    },
  }
}

/** All 36 service pages, keyed `${engine}/${slug}`. */
export const serviceDetails: Record<string, ServiceDetail> = Object.fromEntries(
  engines.flatMap((e) =>
    e.services.map((s) => [
      `${e.key}/${s.slug}`,
      e.key === 'automate' && s.slug === 'ai-agent-development' ? aiAgentDevelopment : draftService(e, s.name, s.slug),
    ]),
  ),
)
