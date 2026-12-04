/**
 * Work listing copy — Figma "Work — Desktop 1440 (/work)" (69:3402). All client cases, numbers, quotes and the metric
 * receipt are DUMMY until clients approve them (docs/generated/dummy-data-register.md).
 * LAUNCH RULE (Figma dev note): do not publish /work with fewer than 3 real, client-approved cases.
 * Cases are seeded into the CMS (admin → Content → Case studies); this file is the fallback while that collection is empty.
 */
import type { EngineKey } from './service-catalogue'
import type { Img } from './service-details'

export const callCta = { label: 'Book a 15-min call', href: '/contact#book' }
export const auditCta = { label: 'Get a free audit', href: '/contact?topic=funnel-audit#contact-form' }

export const hero = {
  title: 'Work that moved a number.',
  intro: 'Every case here shows where the client started, the time window and where the number comes from. Client-approved — or marked “Under NDA”.',
  proof: [
    { value: '40+', label: 'systems live in production' },
    { value: '10', label: 'industries' },
    { value: '6 wks', label: 'median kick-off to live' },
    { value: '92%', label: 'of clients stay past year one' },
  ],
}

export const shortAnswer = {
  question: 'What results have growthpilot.ai clients seen?',
  answer:
    'Recent results include replies in under 5 seconds and 41% more property viewings, 2.1× online clinic bookings, 68% of dispatch questions answered by an AI agent, and client onboarding cut from 9 days to 2. Every number shows its starting point, time window and source, and is approved by the client.',
  facts: [
    { label: 'Cases', value: '7 published' },
    { label: 'Typical go-live', value: '6 weeks (median)' },
    { label: 'Rule', value: 'Client-approved numbers only' },
  ],
}

/** Filter keys for the industry chips (the "All cases" filter bar). */
export type CaseIndustry = 'real-estate' | 'healthcare' | 'logistics' | 'finance' | 'retail' | 'education' | 'saas'

export const caseIndustries: { key: CaseIndustry; label: string }[] = [
  { key: 'real-estate', label: 'Real estate' },
  { key: 'healthcare', label: 'Healthcare' },
  { key: 'logistics', label: 'Logistics' },
  { key: 'finance', label: 'Finance' },
  { key: 'retail', label: 'Retail & D2C' },
  { key: 'education', label: 'Education' },
  { key: 'saas', label: 'SaaS' },
]

export type CaseStudy = {
  slug: string
  /** Client name, or null when the case is under NDA. */
  client: string | null
  engine: EngineKey
  industry: CaseIndustry
  country: string
  title: string
  /** <title> tag for the case page (≤ 43 characters). */
  seoTitle: string
  metrics: [{ value: string; label: string }, { value: string; label: string }]
  image: Img
  featured?: boolean
}

export const caseHref = (slug: string) => `/work/${slug}`

const img = (src: string, alt: string, height = 1200): Img => ({ src, alt, width: 1800, height })

export const cases: CaseStudy[] = [
  {
    slug: 'northpeak-realty',
    seoTitle: 'Northpeak Realty: every lead answered in 5s',
    client: 'Northpeak Realty',
    engine: 'automate',
    industry: 'real-estate',
    country: 'UAE',
    title: 'Every portal lead answered in under 5 seconds',
    metrics: [
      { value: '<5 sec', label: 'first reply' },
      { value: '41%', label: 'more viewings' },
    ],
    image: img('/images/home/case-real-estate.jpg', 'Bright furnished show-apartment living room with a blue sofa', 1201),
    featured: true,
  },
  {
    slug: 'kestrel-logistics',
    seoTitle: 'Kestrel Logistics: AI agent resolves 68%',
    client: 'Kestrel Logistics',
    engine: 'automate',
    industry: 'logistics',
    country: 'UK',
    title: 'Dispatch questions answered by an AI agent, not a call centre',
    metrics: [
      { value: '68%', label: 'tickets resolved by the agent' },
      { value: '3 wks', label: 'to pilot' },
    ],
    image: img('/images/cases/kestrel-logistics.jpg', 'Container ship and cranes at a busy port'),
  },
  {
    slug: 'helix-health',
    seoTitle: 'Helix Health: 2.1× bookings via WhatsApp',
    client: 'Helix Health',
    engine: 'automate',
    industry: 'healthcare',
    country: 'India',
    title: 'Clinic bookings moved from phone queues to WhatsApp',
    metrics: [
      { value: '2.1×', label: 'online bookings' },
      { value: '−35%', label: 'no-shows' },
    ],
    image: img('/images/cases/helix-health.jpg', 'Modern medical centre reception with curved white columns', 1202),
  },
  {
    slug: 'meridian-capital',
    seoTitle: 'Meridian Capital: onboarding in 2 days',
    client: 'Meridian Capital',
    engine: 'build',
    industry: 'finance',
    country: 'UK',
    title: 'Client onboarding cut from 9 days to 2',
    metrics: [
      { value: '2 days', label: 'to onboard' },
      { value: '0', label: 'manual re-keying' },
    ],
    image: img('/images/cases/meridian-capital.jpg', 'Laptop and printed charts on an office desk', 1202),
  },
  {
    slug: 'lumora-skincare',
    seoTitle: 'Lumora Skincare: 3.2× return on ad spend',
    client: 'Lumora Skincare',
    engine: 'grow',
    industry: 'retail',
    country: 'UAE',
    title: 'Search and ads rebuilt around what buyers actually ask',
    metrics: [
      { value: '3.2×', label: 'return on ad spend' },
      { value: '+58%', label: 'organic sessions' },
    ],
    image: img('/images/cases/lumora-skincare.jpg', 'Skincare bottles and a jade roller on dark fabric', 1352),
  },
  {
    slug: 'brightside-academy',
    seoTitle: 'Brightside Academy: 99.98% exam-week uptime',
    client: 'Brightside Academy',
    engine: 'scale',
    industry: 'education',
    country: 'India',
    title: 'Exam-day traffic handled after a move to the cloud',
    metrics: [
      { value: '99.98%', label: 'uptime in exam week' },
      { value: '−41%', label: 'hosting cost' },
    ],
    image: img('/images/cases/brightside-academy.jpg', 'Server racks with green status lights in a data centre', 1198),
  },
  {
    slug: 'saas-billing-platform',
    seoTitle: 'Billing platform rebuilt with zero downtime',
    client: null,
    engine: 'build',
    industry: 'saas',
    country: 'UK',
    title: 'Billing platform rebuilt without a day of downtime',
    metrics: [
      { value: '0 hrs', label: 'downtime at cut-over' },
      { value: '4×', label: 'faster releases' },
    ],
    image: img('/images/cases/saas-billing.jpg', 'Desk with a monitor showing charts and a laptop', 1202),
  },
]

export const featured = {
  eyebrow: 'Featured case',
  slug: 'northpeak-realty',
  tags: ['Automate — AI', 'Real estate', 'UAE'],
  title: 'Northpeak Realty: every portal lead answered in under 5 seconds.',
  rows: [
    { label: 'Problem', text: 'Leads waited hours for a call-back; buyers booked elsewhere.' },
    { label: 'What we built', text: 'WhatsApp AI agent on every listing, wired to HubSpot and the calendar.' },
    { label: 'Result', text: '41% more viewings booked in 60 days. Live in 6 weeks.' },
  ],
  metrics: [
    { value: '<5 sec', label: 'first reply' },
    { value: '41%', label: 'more viewings' },
    { value: '6 wks', label: 'to go live' },
  ],
  quote: '“Our agents stopped chasing cold leads.”',
  author: 'Omar A., Owner',
  cta: 'Read the Northpeak case',
}

export const listing = {
  eyebrow: 'All cases',
  title: 'Filter by what you need to move.',
  footer: 'Can’t find your industry? We have built for 10 — the playbook usually carries over.',
  footerCta: { label: 'Ask about your industry', href: '/contact?topic=industry#contact-form' },
  /** Cards shown before "Load more". */
  pageSize: 9,
}

export const measure = {
  eyebrow: 'How we measure',
  title: 'Every number comes with its receipt.',
  intro:
    'Before a result goes on this page, it gets a receipt like this one: where the client started, the exact window, the system it came from and who signed it off.',
  never: ['A number without a starting point', 'Impressions, “reach” and other vanity metrics', 'A result we cannot trace back to a system'],
  receipt: {
    id: 'NP-041',
    client: 'Northpeak Realty',
    value: '41%',
    label: 'more viewings booked',
    lines: [
      { label: 'Baseline', text: '126 viewings a month' },
      { label: 'After', text: '178 viewings a month' },
      { label: 'Window', text: '60 days before vs 60 days after go-live' },
      { label: 'Source', text: 'HubSpot viewing records, exported 18 Apr 2026' },
      { label: 'Excluded', text: 'Cancelled and duplicate bookings' },
      { label: 'Signed off', text: 'Omar A., Owner · 22 Apr 2026' },
    ],
    stamp: 'Client-approved',
    stampNote: 'Every case on this page has one.',
  },
}

export const voices = {
  eyebrow: 'In their words',
  title: 'Don’t take our word. Take theirs.',
  aside: 'Want to hear it live? We will set up a reference call with a client before you sign.',
  lead: {
    quote: '“The agent handles 7 in 10 dispatch questions. Our team finally works on the hard ones — and nobody on the night shift misses a driver’s message.”',
    name: 'Lena T.',
    role: 'Operations director, Kestrel Logistics · UK',
    // Placeholder portrait (160 px source) — replace with a client-approved photo before launch.
    image: { src: '/images/avatars/lena.jpg', alt: 'Lena T.', width: 160, height: 160 },
    result: { value: '68%', label: 'dispatch tickets resolved by the agent' },
    link: { label: 'Read the Kestrel story', href: caseHref('kestrel-logistics') },
    verified: 'Verified client · quote approved',
  },
  more: [
    {
      quote: '“Patients book on WhatsApp now. The front desk stopped drowning in calls.”',
      name: 'Dr. Rahul K.',
      role: 'Founder, Helix Health · India',
      initials: 'RK',
      result: { value: '2.1×', label: 'online bookings' },
    },
    {
      quote: '“They told us what not to build. That alone saved us a quarter.”',
      name: 'James O.',
      role: 'COO, Meridian Capital · UK',
      image: { src: '/images/home/avatar-2.jpg', alt: '', width: 160, height: 160 },
      result: { value: '9 → 2', label: 'days to onboard a client' },
    },
  ],
}

/** Answer 1 from Figma; 2–3 DUMMY drafts. */
export const faq = {
  title: 'About our results.',
  items: [
    {
      q: 'Are these real numbers?',
      a: 'Every number is approved by the client and shows its starting point, time window and the system it came from. NDA work shows the numbers without the name.',
    },
    {
      q: 'Can I speak to a client?',
      a: 'Yes. Once we have agreed a scope, we set up a reference call with a client in a similar industry or market — before you sign anything.',
    },
    {
      q: 'How long until we see results?',
      a: 'Most systems go live in 4 to 8 weeks, and we agree the number and how to measure it before we start. Marketing results usually need one to three months of data to read clearly.',
    },
  ],
}

export const cta = {
  title: 'Have a number you want to move?',
  intro: 'Tell us the number. In 15 minutes we will say honestly whether we can move it — and how we would measure it.',
}
