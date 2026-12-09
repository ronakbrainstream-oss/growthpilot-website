/**
 * Industries hub + Industry detail copy.
 * Hub: Figma "Industries hub — Desktop 1440 (/industries)" (70:8679). Detail: Figma template "Industry detail —
 * Desktop 1440 (TEMPLATE /industries/[slug] — Real estate)" (63:5123).
 * Real estate detail copy is from Figma; the other nine detail pages are DUMMY drafts built from the packs below
 * (logged in docs/generated/dummy-data-register.md). DUMMY on the hub too: project counts, results, client names,
 * starter offers, company-size details (Figma dev note 01). LEGAL REVIEW: market rules + "Rules we build for" lines.
 * The industry list must match the Industries mega menu (content/navigation.ts) — same 10 slugs.
 */
import type { EngineKey } from './service-catalogue'
import type { Img } from './service-details'

export type IndustrySlug =
  | 'real-estate'
  | 'healthcare-clinics'
  | 'e-commerce-d2c'
  | 'education-coaching'
  | 'manufacturing-export'
  | 'professional-services'
  | 'financial-services'
  | 'logistics'
  | 'hospitality-travel'
  | 'saas-technology'

export const industryHref = (slug: IndustrySlug) => `/industries/${slug}`

export type SegmentIcon = 'handshake' | 'building' | 'key' | 'chart' | 'users' | 'store' | 'clinic' | 'school' | 'factory' | 'briefcase' | 'truck' | 'code' | 'blocks'
export type StageStatus = 'live' | 'working' | 'would'

export type Industry = {
  slug: IndustrySlug
  name: string
  /** Lower-case for sentences ("built for real estate"). */
  noun: string
  /** DUMMY — from the case CMS later (cases tagged with the industry). */
  projects: number
  core: boolean
  image: Img
  /** Hub core card (6 core industries). */
  card?: {
    audience: string
    uses: [string, string, string]
    result: { value: string; label: string; client: string }
    startWith: string
    rules: string
  }
  /** Hub compact row (4 more industries). */
  row?: { audience: string; solutions: { label: string; href?: string }[] }
}

const img = (src: string, alt: string, width = 1800, height = 1200): Img => ({ src, alt, width, height })

export const industries: Industry[] = [
  {
    slug: 'real-estate',
    name: 'Real estate',
    noun: 'real estate',
    projects: 12,
    core: true,
    image: img('/images/industries/real-estate.jpg', 'Apartment building with balconies in warm evening light'),
    card: {
      audience: 'Brokerages · Developers · Property managers',
      uses: ['WhatsApp lead agent on every listing', 'Viewing booking with reminders', 'Portal leads into one CRM'],
      result: { value: '3.4×', label: 'listing visits in 60 days', client: 'Northpeak Realty · UAE' },
      startWith: '2-week lead-response audit',
      rules: 'RERA · Trakheesi · DPDP',
    },
  },
  {
    slug: 'healthcare-clinics',
    name: 'Healthcare & clinics',
    noun: 'healthcare',
    projects: 9,
    core: true,
    image: img('/images/industries/healthcare.jpg', 'Bright clinic waiting area with reception desk and chairs'),
    card: {
      audience: 'Clinics · Diagnostics · Dental & aesthetics',
      uses: ['WhatsApp booking assistant', 'Reminders that cut no-shows', 'Reports and follow-ups on chat'],
      result: { value: '2.1×', label: 'online bookings · −35% no-shows', client: 'Helix Health · India' },
      startWith: 'Booking-flow pilot in 4 weeks',
      rules: 'DPDP · UAE health data law · UK GDPR',
    },
  },
  {
    slug: 'e-commerce-d2c',
    name: 'E-commerce & D2C',
    noun: 'e-commerce',
    projects: 11,
    core: true,
    image: img('/images/industries/ecommerce.jpg', 'Packed cardboard boxes and tags for online orders', 1800, 1195),
    card: {
      audience: 'D2C brands · Marketplaces sellers · Retail chains',
      uses: ['Order-tracking assistant', 'Search, ads and GEO', 'Abandoned-cart recovery on WhatsApp'],
      result: { value: '2×', label: 'orders from returning buyers', client: 'Lumora Skincare · UAE' },
      startWith: '30-day growth sprint',
      rules: 'Consumer protection · PECR (UK)',
    },
  },
  {
    slug: 'education-coaching',
    name: 'Education & coaching',
    noun: 'education',
    projects: 7,
    core: true,
    image: img('/images/industries/education.jpg', 'Letter tiles spelling “learn languages online” beside a laptop and phone'),
    card: {
      audience: 'Coaching institutes · Schools · Online academies',
      uses: ['Admissions enquiry agent', 'Exam-day ready cloud', 'Parent updates on WhatsApp'],
      result: { value: '+38%', label: 'enrolments', client: 'Brightside Academy · India' },
      startWith: 'Admissions-season readiness check',
      rules: 'DPDP (children’s data) · UK GDPR',
    },
  },
  {
    slug: 'manufacturing-export',
    name: 'Manufacturing & export',
    noun: 'manufacturing',
    projects: 6,
    core: true,
    image: img('/images/industries/manufacturing.jpg', 'Industrial plant with tanks, pipes and steel walkways'),
    card: {
      audience: 'Exporters · Component makers · Distributors',
      uses: ['B2B export lead engine', 'Quote and RFQ automation', 'ERP & CRM integration'],
      result: { value: '$1.2M', label: 'new export pipeline', client: 'Exporter under NDA · India' },
      startWith: 'B2B lead engine pilot (6 weeks)',
      rules: 'Export data · e-invoicing (GST / VAT)',
    },
  },
  {
    slug: 'professional-services',
    name: 'Professional services',
    noun: 'professional services',
    projects: 8,
    core: true,
    image: img('/images/industries/professional-services.jpg', 'Desk with a framed certificate, documents and a scales-of-justice statue', 1800, 1202),
    card: {
      audience: 'Law · Accounting · Consulting firms',
      uses: ['Client intake and conflict checks', 'Document Q&A with sources', 'Billing and follow-up automation'],
      result: { value: '−50%', label: 'admin time', client: 'Firm under NDA · UK' },
      startWith: 'Intake automation in 3 weeks',
      rules: 'Client confidentiality · UK GDPR',
    },
  },
  {
    slug: 'financial-services',
    name: 'Financial services',
    noun: 'financial services',
    projects: 5,
    core: false,
    image: img('/images/cases/meridian-capital.jpg', 'Laptop and printed charts on an office desk', 1800, 1202),
    row: {
      audience: 'Advisers, NBFCs and fintechs',
      solutions: [{ label: 'Claims automation agent', href: '/solutions/claims-automation-agent' }, { label: 'KYC-safe onboarding' }],
    },
  },
  {
    slug: 'logistics',
    name: 'Logistics',
    noun: 'logistics',
    projects: 4,
    core: false,
    image: img('/images/cases/kestrel-logistics.jpg', 'Container ship and cranes at a busy port'),
    row: { audience: 'Freight, couriers and 3PLs', solutions: [{ label: 'Dispatch Q&A agent' }, { label: 'Live tracking on WhatsApp' }] },
  },
  {
    slug: 'hospitality-travel',
    name: 'Hospitality & travel',
    noun: 'hospitality',
    projects: 3,
    core: false,
    image: img('/images/industries/hub-band.jpg', 'Four colleagues talking around a table with laptops in a bright office'),
    row: { audience: 'Hotels, tour operators, venues', solutions: [{ label: 'Booking and upsell assistant' }, { label: 'Multi-language guest chat' }] },
  },
  {
    slug: 'saas-technology',
    name: 'SaaS & technology',
    noun: 'SaaS',
    projects: 6,
    core: false,
    image: img('/images/cases/saas-billing.jpg', 'Desk with a monitor showing charts and a laptop', 1800, 1202),
    row: { audience: 'B2B software companies', solutions: [{ label: 'Dedicated product team', href: '/dedicated-teams' }, { label: 'Usage-based growth loops' }] },
  },
]

export const industryBySlug = (slug: string) => industries.find((i) => i.slug === slug)

/* ─────────────────────────────── Industries hub ─────────────────────────────── */

export const hub = {
  hero: {
    eyebrow: 'Industries',
    title: 'Built around how your industry actually sells.',
    intro:
      'Every industry has its own buyers, rules and busy seasons. We start from those — then pick the engine. Ten industries across India, the UAE and the UK.',
    indexLabel: 'Jump to',
    image: img('/images/industries/hub-band.jpg', 'Four colleagues talking around a table with laptops in a bright office'),
  },
  shortAnswer: {
    question: 'Which industries does growthpilot.ai work with?',
    answer:
      'We work with ten industries and go deepest in six: real estate, healthcare and clinics, e-commerce and D2C, education, manufacturing and export, and professional services. Every build follows the data, consent and messaging rules of India, the UAE or the UK — wherever the business sells.',
    facts: [
      { label: 'Industries', value: '10 · 6 core' },
      { label: 'Markets', value: 'India · UAE · UK' },
      { label: 'Start with', value: 'An industry-specific pilot' },
    ],
  },
  core: {
    eyebrow: 'Where we go deepest',
    title: 'Six industries we know by heart.',
    intro: 'Each one shows who we work with, what we usually build first and a result from a real client.',
  },
  more: { eyebrow: 'Also building for', title: 'Four more, growing every quarter.' },
  market: {
    eyebrow: 'Built for your market',
    title: 'Same industry, different rules.',
    intro: 'A clinic in India and one in the UK need different consent, messaging and data rules. We design for yours from day one.',
    columns: ['Data & privacy', 'Messaging & marketing', 'Invoicing & tax', 'Our team hours'],
    rows: [
      { market: 'India', cells: ['DPDP Act 2023 — consent and purpose limits', 'WhatsApp opt-in · TRAI DLT for SMS', 'GST e-invoicing', '09:00–18:00 IST'] },
      {
        market: 'UAE',
        cells: ['PDPL (Federal Decree-Law 45/2021) · free-zone data rules', 'WhatsApp opt-in · TDRA guidelines', 'VAT · e-invoicing roll-out', '09:00–18:00 GST'],
      },
      { market: 'UK', cells: ['UK GDPR · Data Protection Act 2018', 'PECR for email, SMS and calls', 'VAT · Making Tax Digital', '09:00–17:30 UK time'] },
    ],
    note: 'Summary only, not legal advice. Every build gets a short compliance check with your adviser.',
  },
  sizes: {
    eyebrow: 'Who we fit',
    title: 'From owner-led to multi-site.',
    items: [
      {
        name: 'Owner-led',
        size: '10–50 people',
        text: 'The owner decides, the team is busy.',
        firstStep: 'One engine, one number. Usually a WhatsApp agent or a new website.',
        timeline: '4–8 weeks',
        model: 'Fixed project',
      },
      {
        name: 'Growing mid-market',
        size: '50–500 people',
        text: 'Several teams, several tools that do not talk.',
        firstStep: 'Two engines together — e.g. Automate + Grow — with one dashboard.',
        timeline: '8–16 weeks',
        model: 'Project, then retainer',
      },
      {
        name: 'Multi-site / group',
        size: 'Several branches or brands',
        text: 'Same process, many locations or markets.',
        firstStep: 'A shared platform rolled out branch by branch.',
        timeline: '3–6 months',
        model: 'Dedicated team',
      },
    ],
  },
  /** Answer 1 from Figma; 2–3 DUMMY drafts. */
  faq: {
    title: 'About industries.',
    items: [
      {
        q: 'Do you only work in these ten industries?',
        a: 'No. Most of what we build — answering leads, booking, follow-ups and reporting — carries across industries. We list the ten where we have the most proof.',
      },
      {
        q: 'Do you follow local data rules?',
        a: 'Yes. Every build follows the consent, messaging and data rules of the market you sell in — DPDP in India, PDPL in the UAE, UK GDPR and PECR in the UK — and gets a short compliance check with your adviser.',
      },
      {
        q: 'Can you start with a small pilot?',
        a: 'Yes. Each industry has a starter project of 2–6 weeks with one clear number to move. You decide on the next step once you have seen the result.',
      },
    ],
  },
  cta: {
    title: 'Don’t see your industry?',
    intro:
      'Most of what we build — answering leads, booking, follow-ups, reporting — carries across industries. Tell us how you sell; we will tell you honestly if we fit.',
    primary: { label: 'Book a 15-min call', href: '/contact#book' },
    secondary: { label: 'See our work', href: '/work' },
  },
}

/* ─────────────────────────────── Industry detail ─────────────────────────────── */

export type IndustryDetail = {
  hero: { title: string; intro: string; caseLink?: { label: string; href: string }; image: Img }
  shortAnswer: { question: string; answer: string; facts: { label: string; value: string }[] }
  constraints: { title: string; intro: string; rows: [string, string][] }
  stages: { title: string; intro: string; items: { key: string; title: string; bullets: string[]; status: StageStatus }[] }
  segments: { title: string; items: { name: string; text: string; services: string; icon: SegmentIcon }[] }
  proof?: {
    title: string
    problem: string
    approach: string
    result: string
    metrics: { value: string; label: string }[]
    quote: string
    author: string
  }
  integrations: { title: string; intro: string; groups: { name: string; items: string[] }[] }
  compliance: { title: string; intro: string; rows: { market: string; rule: string; where: string }[] }
  services: { title: string; links: { engine: EngineKey; slug: string }[] }
  faq: { title: string; items: { q: string; a: string }[] }
  cta: { eyebrow: string; title: string; intro: string; primary: { label: string; href: string }; send: { label: string; text: string }[] }
}

export const industryMeta = { updated: { iso: '2026-11-30', label: '30 Nov 2026' }, reviewer: 'Arjun Mehta, Co-founder' }

export const stageStatus: Record<StageStatus, string> = { live: 'Built · live', working: 'Working version', would: 'We would build' }

/** Figma copy (63:5123). Northpeak figures are DUMMY (same as Home and Work). */
const realEstate: IndustryDetail = {
  hero: {
    title: 'Turn portal leads into booked viewings — automatically.',
    intro:
      'Websites, WhatsApp AI, CRM automation and performance marketing built for brokerages, developers and property managers in India, the UAE and the UK.',
    caseLink: { label: 'See the Northpeak case', href: '/work/northpeak-realty' },
    image: img('/images/industries/real-estate-hero.jpg', 'Modern apartment building with glass balconies against a blue sky', 1200, 1800),
  },
  shortAnswer: {
    question: 'How can AI help a real estate business get more viewings?',
    answer:
      'AI answers every portal and WhatsApp enquiry in seconds, asks budget, area and timeline, then books the viewing straight into the agent’s calendar with reminders. For one UAE brokerage this meant replies in under 5 seconds and 41% more viewings booked within 60 days.',
    facts: [
      { label: 'First reply', value: 'Under 5 seconds' },
      { label: 'Live in', value: 'About 6 weeks' },
      { label: 'Works with', value: 'Property portals · WhatsApp · your CRM' },
    ],
  },
  constraints: {
    title: 'Four realities we design around.',
    intro: 'Every decision on this page starts from how property is actually bought, sold and let.',
    rows: [
      ['Leads arrive from 5+ portals and ads, each in a different format.', 'Every lead lands in one CRM within seconds, de-duplicated and tagged by source and project.'],
      ['Buyers expect a reply in minutes — often at night, on WhatsApp.', 'A WhatsApp AI agent replies 24/7, answers from live listing data and hands hot leads to an agent.'],
      ['Viewings slip: no-shows, double bookings, wrong addresses.', 'Calendar-synced booking with location pins and reminders 24 h and 2 h before.'],
      ['Listings, prices and availability change every day.', 'One source of truth that updates the website, portals and the AI agent together.'],
    ],
  },
  stages: {
    title: 'From first enquiry to renewal.',
    intro: 'Each stage shows what we build and how far it has gone — honestly marked.',
    items: [
      { key: 'Capture', title: 'Lead capture & routing', bullets: ['Portal + ad leads into one CRM', 'Auto-assign by project and language'], status: 'live' },
      { key: 'Qualify', title: 'WhatsApp AI agent', bullets: ['Asks budget, area, timeline', 'Scores intent, alerts the agent'], status: 'live' },
      { key: 'View', title: 'Viewing scheduler', bullets: ['Calendar booking with map pin', 'Reminders cut no-shows'], status: 'live' },
      { key: 'Close', title: 'Offer & document flow', bullets: ['Offer tracking and e-signature', 'Checklist for every deal'], status: 'working' },
      { key: 'Retain', title: 'Renewals & referrals', bullets: ['Lease renewal reminders', 'Review and referral requests'], status: 'would' },
    ],
  },
  segments: {
    title: 'Different buyers, different systems.',
    items: [
      { name: 'Brokerages', text: 'More viewings from the leads you already pay for.', services: 'Lead routing · WhatsApp AI · CRM', icon: 'handshake' },
      { name: 'Developers', text: 'Launch campaigns and project sites that sell off-plan.', services: 'Project sites · ads · inventory sync', icon: 'building' },
      { name: 'Property managers', text: 'Fewer calls about rent, repairs and renewals.', services: 'Tenant bot · ticketing · renewals', icon: 'key' },
      { name: 'Investors & REITs', text: 'One view of portfolio, leads and performance.', services: 'Dashboards · data · reporting', icon: 'chart' },
    ],
  },
  proof: {
    title: 'Northpeak Realty, UAE: from missed leads to booked viewings.',
    problem: 'Portal leads waited hours for a call-back; most booked with faster agencies.',
    approach: 'WhatsApp AI agent on every listing, leads routed to HubSpot, viewing booking with reminders.',
    result: 'Replies in under 5 seconds and 3.4× more listing visits in 60 days.',
    metrics: [
      { value: '<5 sec', label: 'first reply' },
      { value: '3.4×', label: 'listing visits' },
      { value: '41%', label: 'more viewings booked' },
      { value: '6 wks', label: 'to go live' },
    ],
    quote: '“Our agents stopped chasing cold leads. They now spend the day in viewings.”',
    author: 'Omar A. · Owner, Northpeak Realty · UAE',
  },
  integrations: {
    title: 'Connected to the tools you already use.',
    intro: 'We plug into your portals, CRM and messaging — no rip-and-replace.',
    groups: [
      { name: 'Property portals', items: ['Property Finder', 'Bayut', 'Rightmove', 'Zoopla', '99acres', 'MagicBricks'] },
      { name: 'CRM', items: ['HubSpot', 'Zoho CRM', 'Salesforce'] },
      { name: 'Messaging', items: ['WhatsApp', 'WhatsApp Business API', 'Email', 'SMS'] },
      { name: 'Scheduling & documents', items: ['Google Calendar', 'Outlook', 'DocuSign'] },
      { name: 'Payments & ads', items: ['Meta', 'Stripe', 'Razorpay', 'Google Ads'] },
    ],
  },
  compliance: {
    title: 'Built in where it matters.',
    intro: 'We build the controls; your legal team keeps final sign-off.',
    rows: [
      { market: 'UAE', rule: 'Trakheesi permit number on property ads', where: 'Listing pages and ads show the permit number from your listing data.' },
      { market: 'India', rule: 'RERA registration number on project marketing', where: 'Project sites, ads and brochures carry the RERA number automatically.' },
      { market: 'UK', rule: 'Material information in listings (NTSELAT guidance)', where: 'Listing templates include required fields before a listing can publish.' },
      {
        market: 'India · UK · UAE',
        rule: 'Consent for marketing messages (DPDP Act, UK GDPR, UAE PDPL)',
        where: 'WhatsApp and email follow-ups only after recorded opt-in; easy opt-out.',
      },
    ],
  },
  services: {
    title: 'What real estate clients use most.',
    links: [
      { engine: 'automate', slug: 'whatsapp-ai-chatbot' },
      { engine: 'automate', slug: 'ai-agent-development' },
      { engine: 'build', slug: 'website-development' },
      { engine: 'grow', slug: 'performance-marketing' },
      { engine: 'automate', slug: 'crm-automation' },
    ],
  },
  /** Answer 1 from Figma; 2–5 DUMMY drafts. */
  faq: {
    title: 'Real estate questions we hear most.',
    items: [
      {
        q: 'Can you connect leads from Property Finder, Bayut or Rightmove?',
        a: 'Yes. Portal leads flow into your CRM within seconds, tagged by source and project, so nobody waits for a call-back.',
      },
      {
        q: 'Will the WhatsApp AI agent give wrong prices or availability?',
        a: 'It only answers from your live listing data. If a price or unit is not in the data, it says so and hands the chat to an agent instead of guessing.',
      },
      {
        q: 'Do you work with small brokerages?',
        a: 'Yes. Most brokerages start with one piece — usually the WhatsApp agent on their listings — and add viewing booking once it pays for itself.',
      },
      {
        q: 'How long until we see results?',
        a: 'Most clients are live in about 6 weeks and see faster replies from day one. Booked viewings are measured over the first 60 days against the 60 days before.',
      },
      {
        q: 'Who owns the leads and the data?',
        a: 'You do. Leads live in your CRM and accounts, the code sits in your repositories, and we sign a data processing agreement before we touch anything.',
      },
    ],
  },
  cta: {
    eyebrow: 'Free funnel audit',
    title: 'Send us last month’s lead export. We’ll show where buyers are slipping away.',
    intro: 'Within three business days you get a one-page report: response times, drop-off by stage and the three fixes worth doing first.',
    primary: { label: 'Get a free funnel audit', href: '/contact?topic=funnel-audit#contact-form' },
    send: [
      { label: 'Send', text: 'A CSV or screenshot of last month’s leads' },
      { label: 'Get', text: 'A one-page funnel report in 3 days' },
      { label: 'Cost', text: 'Free · NDA on request' },
    ],
  },
}

/**
 * Draft pack for the nine template pages without Figma copy. Copy rules (8 Dec 2026 clean-up): no invented
 * statistics, results, project counts, client names or quotes — only how the industry works and what we build.
 * Case studies come back (hero link + proof band) once a real, approved case exists for the industry.
 */
type Pack = {
  title: string
  intro: string
  question: string
  answer: string
  liveIn: string
  worksWith: string
  constraints: [string, string][]
  stages: [string, string, string, string, StageStatus][]
  segments: [string, string, string, SegmentIcon][]
  integrations: [string, string[]][]
  compliance: [string, string, string][]
  services: [EngineKey, string][]
  /** Short-answer fact "Start with": the smallest first step we offer (no numbers that are results). */
  startWith: string
  /** Five questions buyers in this industry really ask — specific to the industry, 1–3 sentence answers. */
  faq: [string, string][]
}

const packs: Record<Exclude<IndustrySlug, 'real-estate'>, Pack> = {
  'healthcare-clinics': {
    title: 'Fill every chair — without adding front-desk staff.',
    intro: 'WhatsApp booking, reminders, patient follow-ups and clinic websites built for clinics, diagnostics and dental groups in India, the UAE and the UK.',
    question: 'How can AI help a clinic get more bookings?',
    answer:
      'An AI assistant books, reschedules and reminds patients on WhatsApp around the clock, reading live slots from your calendar or clinic software. Anything clinical goes straight to your staff.',
    liveIn: 'About 4 weeks',
    worksWith: 'WhatsApp · your calendar or clinic software',
    constraints: [
      ['Patients call when the front desk is busiest — or closed.', 'A WhatsApp assistant books 24/7 from the live diary and hands anything medical to staff.'],
      ['No-shows leave empty chairs that could have been filled.', 'Reminders 24 h and 2 h before, with one-tap reschedule that frees the slot.'],
      ['Health data has stricter rules than any other data.', 'Opt-in first, in-region hosting and logged consent for every message.'],
      ['Reports and follow-ups eat hours of staff time.', 'Reports and next-visit nudges go out on chat automatically.'],
    ],
    stages: [
      ['Enquire', 'Website & chat enquiries', 'Treatment pages that answer first', 'Enquiries tagged by treatment', 'live'],
      ['Book', 'WhatsApp booking assistant', 'Live slots from your diary', 'Books in English, Hindi or Arabic', 'live'],
      ['Visit', 'Reminders & check-in', 'Reminders before every visit', 'Prep notes and map pin', 'live'],
      ['Follow up', 'Reports & follow-ups', 'Lab reports on chat', 'Next-visit suggestions', 'working'],
      ['Return', 'Reviews & recall', 'Review requests after visits', 'Recall for check-ups', 'would'],
    ],
    segments: [
      ['Multi-site clinics', 'One booking flow across every branch.', 'Booking assistant · routing · dashboards', 'clinic'],
      ['Diagnostics', 'Reports delivered on chat, not by phone.', 'Report delivery · reminders · payments', 'chart'],
      ['Dental & aesthetics', 'More consultations from ads and enquiries.', 'Ads · landing pages · follow-ups', 'users'],
      ['Specialist practices', 'Fewer calls, fuller diaries.', 'Booking · reminders · reviews', 'briefcase'],
    ],
    integrations: [
      ['Calendar & clinic software', ['Google Calendar', 'Outlook', 'Clinic software via API']],
      ['Messaging', ['WhatsApp Business API', 'SMS', 'Email']],
      ['CRM', ['HubSpot', 'Zoho CRM', 'Google Sheets']],
      ['Payments', ['Razorpay', 'Stripe', 'Payment links']],
    ],
    compliance: [
      ['India', 'DPDP Act — consent and purpose limits', 'Every patient opts in before the first message; consent logged with time and wording.'],
      ['UAE', 'Health data law — data kept in the country', 'Hosted in-region, encrypted, deleted after your retention period.'],
      ['UK', 'UK GDPR — special category data', 'Data processing agreement and access controls before go-live.'],
    ],
    services: [['automate', 'whatsapp-ai-chatbot'], ['automate', 'voice-ai-agents'], ['build', 'website-development'], ['grow', 'performance-marketing'], ['automate', 'workflow-automation']],
    startWith: 'A 2-week booking-flow audit',
    faq: [
      ['Can the assistant give medical advice?', 'No. It handles bookings, reminders and general questions such as timings and prep notes. Anything clinical is handed to your staff.'],
      ['Will it work with our clinic software?', 'If your software has an API or a shared calendar, the assistant reads live slots from it. If not, we start with Google Calendar or Outlook and connect your software later.'],
      ['Can patients book in Hindi or Arabic?', 'Yes. The assistant replies in English, Hindi or Arabic and switches when the patient does.'],
      ['Where is patient data kept, and who owns it?', 'You own it. It is hosted in-region, encrypted and deleted after your retention period, under a data processing agreement signed before go-live.'],
      ['Can reception take over a conversation?', 'Yes. Staff can step into any chat, and the assistant waits until they hand it back.'],
    ],
  },
  'e-commerce-d2c': {
    title: 'More repeat orders from the buyers you already have.',
    intro: 'Stores, search and ads, order-tracking assistants and WhatsApp campaigns built for D2C brands and retail chains in India, the UAE and the UK.',
    question: 'How can AI help an e-commerce brand sell more?',
    answer:
      'AI answers “where is my order?” on WhatsApp, recovers abandoned carts and keeps search and ads tuned to what buyers actually ask. Marketing messages go only to buyers who have opted in.',
    liveIn: 'About 6 weeks',
    worksWith: 'Shopify · WhatsApp · your ad accounts',
    constraints: [
      ['“Where is my order?” fills the support inbox.', 'An order-tracking assistant answers from live courier data in seconds.'],
      ['Carts are abandoned at checkout every day.', 'Consent-based WhatsApp and email recovery with the exact items left behind.'],
      ['Ad costs keep rising.', 'Search, ads and GEO built around what buyers actually ask.'],
      ['Stock and prices change daily across channels.', 'One product feed that updates the store, ads and the assistant together.'],
    ],
    stages: [
      ['Discover', 'Search, ads & GEO', 'Product pages AI search can quote', 'Ads tuned to margin', 'live'],
      ['Buy', 'Store & checkout', 'Fast store, fewer steps', 'Cart recovery on WhatsApp', 'live'],
      ['Deliver', 'Order-tracking assistant', 'Live courier status on chat', 'Returns started on chat', 'live'],
      ['Return', 'Repeat-purchase flows', 'Replenishment reminders', 'Loyalty offers by segment', 'working'],
      ['Grow', 'Marketplace sync', 'One feed for every marketplace', 'Stock alerts', 'would'],
    ],
    segments: [
      ['D2C brands', 'More repeat orders at a lower ad cost.', 'Store · ads · WhatsApp flows', 'store'],
      ['Marketplace sellers', 'One feed, fewer listing errors.', 'Feeds · stock sync · reporting', 'chart'],
      ['Retail chains', 'Online and in-store in one view.', 'Click-and-collect · CRM · dashboards', 'building'],
      ['Subscription brands', 'Fewer cancellations, more renewals.', 'Billing · reminders · win-back', 'users'],
    ],
    integrations: [
      ['Store', ['Shopify', 'WooCommerce', 'Magento']],
      ['Messaging', ['WhatsApp Business API', 'Email', 'SMS']],
      ['Ads & analytics', ['Meta', 'Google Ads', 'GA4']],
      ['Payments & shipping', ['Razorpay', 'Stripe', 'Shiprocket', 'Aramex']],
    ],
    compliance: [
      ['India', 'Consumer Protection (E-Commerce) Rules', 'Seller details, returns and grievance contact on every product page.'],
      ['UK', 'PECR for email and SMS marketing', 'Marketing messages only after opt-in; one-click unsubscribe.'],
      ['UAE', 'Consumer protection law', 'Clear prices in AED with VAT and refund terms at checkout.'],
    ],
    services: [['build', 'ecommerce-development'], ['grow', 'performance-marketing'], ['grow', 'geo-ai-search'], ['grow', 'email-whatsapp-marketing'], ['automate', 'whatsapp-ai-chatbot']],
    startWith: 'Order tracking on WhatsApp first',
    faq: [
      ['Does it work with our Shopify store?', 'Yes. We connect through the Shopify API, and the same way for WooCommerce or Magento, so the assistant sees live orders, stock and prices.'],
      ['Can it read our courier’s tracking?', 'It reads status from Shiprocket, Aramex or your courier’s API and answers with the latest scan. If a parcel is stuck, it hands the chat to your team.'],
      ['Will cart-recovery messages annoy buyers?', 'They go only to buyers who opted in, with a limit you set per cart and an unsubscribe in every message.'],
      ['Can it handle returns and refunds?', 'It starts a return on chat under your policy and creates the request in your store. Refunds still need approval from your team.'],
      ['Who owns the customer lists and ad accounts?', 'You do. The store, ad accounts and customer data stay in your name, and our access can be removed at any time.'],
    ],
  },
  'education-coaching': {
    title: 'Answer every admissions enquiry — even in peak season.',
    intro: 'Admissions agents, parent updates, exam-ready platforms and campaigns built for coaching institutes, schools and online academies in India, the UAE and the UK.',
    question: 'How can AI help an education business enrol more students?',
    answer:
      'An admissions agent answers course, fee and batch questions on WhatsApp in seconds, books counselling calls and follows up until a parent decides. Counsellors take over when a family is ready to talk.',
    liveIn: 'About 5 weeks',
    worksWith: 'WhatsApp · your LMS or CRM',
    constraints: [
      ['Enquiries peak in a few weeks a year.', 'An admissions agent handles the peak without hiring temporary staff.'],
      ['Parents ask the same questions again and again.', 'Answers from your course and fee data, in their language.'],
      ['Exam-day traffic can take a platform down.', 'Cloud set up to scale for exam week and back down after.'],
      ['Children’s data needs extra care.', 'Parental consent and minimal data, designed in from day one.'],
    ],
    stages: [
      ['Enquire', 'Admissions enquiry agent', 'Course and fee answers on chat', 'Counselling calls booked', 'live'],
      ['Enrol', 'Enrolment flow', 'Forms and payments on chat', 'Documents collected once', 'live'],
      ['Learn', 'Exam-ready platform', 'Scales for exam week', 'Uptime monitored 24/7', 'live'],
      ['Update', 'Parent updates', 'Attendance and results on WhatsApp', 'Fee reminders', 'working'],
      ['Refer', 'Alumni & referrals', 'Referral requests after results', 'Alumni community', 'would'],
    ],
    segments: [
      ['Coaching institutes', 'More enrolments from the same enquiries.', 'Admissions agent · ads · CRM', 'school'],
      ['Schools', 'Fewer calls from parents.', 'Parent updates · fees · website', 'building'],
      ['Online academies', 'A platform that holds on exam day.', 'Cloud · LMS · analytics', 'code'],
      ['Corporate training', 'Bookings and reporting in one place.', 'Booking · billing · dashboards', 'briefcase'],
    ],
    integrations: [
      ['Learning platforms', ['Moodle', 'Teachable', 'Custom LMS via API']],
      ['Messaging', ['WhatsApp Business API', 'Email', 'SMS']],
      ['CRM', ['HubSpot', 'Zoho CRM', 'LeadSquared']],
      ['Payments', ['Razorpay', 'Stripe', 'Payment links']],
    ],
    compliance: [
      ['India', 'DPDP Act — children’s data and parental consent', 'Parental consent captured before any student data is processed.'],
      ['UK', 'UK GDPR and the Children’s Code', 'Minimal data, high-privacy defaults for under-18s.'],
      ['UAE', 'PDPL — consent for marketing', 'Campaign messages only after recorded opt-in.'],
    ],
    services: [['automate', 'ai-agent-development'], ['automate', 'whatsapp-ai-chatbot'], ['scale', 'cloud-engineering-migration'], ['grow', 'performance-marketing'], ['build', 'web-application-development']],
    startWith: 'An admissions agent for one course',
    faq: [
      ['Will parents know they are talking to an AI?', 'Yes. The agent says so at the start, and a parent can ask for a counsellor at any time.'],
      ['Can it quote fees and scholarships correctly?', 'It answers only from the course and fee data you approve. If the answer is not there, it passes the question to your team rather than guessing.'],
      ['Does it connect to LeadSquared or our CRM?', 'Yes. Every enquiry, booked call and follow-up lands in LeadSquared, HubSpot or Zoho CRM, so counsellors see the full history.'],
      ['Will our platform hold up on exam and results days?', 'We set up hosting to scale for the busy days and back down afterwards, and we load-test before the season starts.'],
      ['How do you handle students under 18?', 'Parental consent first, minimal data and high-privacy defaults, in line with the DPDP Act and the UK Children’s Code.'],
    ],
  },
  'manufacturing-export': {
    title: 'A steady pipeline of export buyers — not just trade fairs.',
    intro: 'B2B lead engines, quote automation and ERP and CRM integration built for exporters, component makers and distributors in India, the UAE and the UK.',
    question: 'How can AI help a manufacturer win more export orders?',
    answer:
      'An AI lead engine finds and qualifies buyers in your target markets, answers RFQs from your catalogue and sends quotes in hours, not days. Your sales team still owns every price and every buyer relationship.',
    liveIn: 'About 6 weeks',
    worksWith: 'Your ERP · CRM · email',
    constraints: [
      ['Most new buyers still come from trade fairs and agents.', 'A B2B lead engine finds and warms buyers in each target market.'],
      ['Quotes take days to prepare.', 'RFQs answered from the catalogue and price rules in hours.'],
      ['Sales, ERP and CRM do not talk to each other.', 'One integration layer so orders and quotes are never typed twice.'],
      ['Every market has its own documents and taxes.', 'Export documents and e-invoicing built into the flow.'],
    ],
    stages: [
      ['Find', 'B2B export lead engine', 'Buyer lists by market', 'Outreach in their language', 'live'],
      ['Qualify', 'RFQ assistant', 'Answers from your catalogue', 'Hands serious buyers to sales', 'live'],
      ['Quote', 'Quote automation', 'Price rules and approvals', 'Quotes out in hours', 'working'],
      ['Fulfil', 'ERP & CRM integration', 'Orders sync to ERP', 'Shipment updates to buyers', 'working'],
      ['Repeat', 'Distributor portal', 'Re-orders without email', 'Stock and price lists', 'would'],
    ],
    segments: [
      ['Exporters', 'New buyers in new markets.', 'Lead engine · website · CRM', 'factory'],
      ['Component makers', 'Faster quotes for OEM buyers.', 'RFQ assistant · quote automation', 'blocks'],
      ['Distributors', 'Re-orders without the phone calls.', 'Portal · ERP sync · reporting', 'truck'],
      ['Contract manufacturers', 'Capacity sold before it is idle.', 'Pipeline · dashboards', 'chart'],
    ],
    integrations: [
      ['ERP', ['SAP Business One', 'Tally', 'Odoo', 'Microsoft Dynamics']],
      ['CRM', ['HubSpot', 'Zoho CRM', 'Salesforce']],
      ['Outreach', ['LinkedIn', 'Email', 'WhatsApp Business API']],
      ['Documents', ['Google Drive', 'DocuSign']],
    ],
    compliance: [
      ['India', 'GST e-invoicing for B2B sales', 'Invoices generated with IRN from the order data.'],
      ['UAE', 'VAT and e-invoicing roll-out', 'Invoice templates ready for the e-invoicing format.'],
      ['UK', 'UK GDPR / PECR for B2B outreach', 'Legitimate-interest checks and opt-out in every message.'],
    ],
    services: [['grow', 'performance-marketing'], ['automate', 'ai-agent-development'], ['build', 'erp-crm-solutions'], ['scale', 'api-systems-integration'], ['automate', 'crm-automation']],
    startWith: 'One target market, one product line',
    faq: [
      ['Can it quote from our own price lists?', 'Yes. It uses your catalogue, price rules and approval limits. Anything outside them goes to sales for sign-off before it is sent.'],
      ['Does it work with Tally or SAP Business One?', 'Yes. Orders and quotes sync with Tally, SAP Business One, Odoo or Dynamics, so nobody types them twice.'],
      ['Will cold outreach hurt our name with buyers?', 'Messages are short, in the buyer’s language and sent at a pace you approve, with an opt-out in each one. You see the buyer list before anything goes out.'],
      ['Can buyers ask technical questions?', 'It answers from your datasheets and specifications. Questions on custom tolerances or engineering go to your technical team.'],
      ['Can we start with one export market?', 'Yes, and we suggest it. We build the buyer list for one market first and add others once the process works.'],
    ],
  },
  'professional-services': {
    title: 'Less admin per client — more billable hours.',
    intro: 'Client intake, document Q&A, billing automation and websites built for law, accounting and consulting firms in India, the UAE and the UK.',
    question: 'How can AI help a professional services firm?',
    answer:
      'AI takes over client intake and conflict checks, answers questions from your own documents with sources, and chases billing and follow-ups. Advice itself always comes from your people.',
    liveIn: 'About 3 weeks',
    worksWith: 'Your practice software · email · documents',
    constraints: [
      ['Intake takes hours of partner and admin time.', 'Online intake with conflict checks before the first meeting.'],
      ['Knowledge sits in years of documents and emails.', 'Document Q&A that always shows its source.'],
      ['Confidentiality is non-negotiable.', 'Private models, access by matter and full audit logs.'],
      ['Invoices and follow-ups slip.', 'Billing reminders and follow-ups sent automatically.'],
    ],
    stages: [
      ['Intake', 'Client intake & conflict checks', 'Online forms and ID checks', 'Conflict search before meetings', 'live'],
      ['Advise', 'Document Q&A', 'Answers with sources', 'Access by matter', 'live'],
      ['Deliver', 'Workflow automation', 'Templates and approvals', 'Deadlines tracked', 'working'],
      ['Bill', 'Billing & follow-ups', 'Time to invoice', 'Payment reminders', 'working'],
      ['Grow', 'Referrals & content', 'Insight pages AI search can quote', 'Referral tracking', 'would'],
    ],
    segments: [
      ['Law firms', 'Faster intake, safer knowledge.', 'Intake · document Q&A · audit logs', 'briefcase'],
      ['Accounting firms', 'Fewer chasers in tax season.', 'Document collection · reminders', 'chart'],
      ['Consulting firms', 'Proposals and reports in less time.', 'Knowledge base · templates', 'users'],
      ['Advisory boutiques', 'A website that wins mandates.', 'Website · content · GEO', 'building'],
    ],
    integrations: [
      ['Practice & documents', ['Clio', 'SharePoint', 'Google Drive']],
      ['Accounting', ['Xero', 'QuickBooks', 'Tally']],
      ['CRM', ['HubSpot', 'Salesforce']],
      ['Messaging', ['Email', 'Microsoft Teams', 'WhatsApp Business API']],
    ],
    compliance: [
      ['UK', 'UK GDPR and client confidentiality', 'Data stays in the UK; access is logged per matter.'],
      ['India', 'DPDP Act — purpose limits', 'Client data used only for the matter it was given for.'],
      ['UAE', 'PDPL and professional secrecy', 'Role-based access and retention rules per client.'],
    ],
    services: [['automate', 'enterprise-knowledge-rag'], ['automate', 'workflow-automation'], ['automate', 'ai-agent-development'], ['build', 'website-development'], ['scale', 'security-compliance']],
    startWith: 'Online intake for one practice area',
    faq: [
      ['Is client data used to train AI models?', 'No. We use private model deployments that do not train on your data, and access is controlled by matter.'],
      ['Will document Q&A make things up?', 'Every answer shows the documents it came from. If your documents do not answer the question, it says so.'],
      ['Does it work with Clio or SharePoint?', 'Yes. It reads from Clio, SharePoint or Google Drive with the same permissions your staff already have.'],
      ['Can it run conflict checks?', 'It searches your client and matter records when an intake form arrives and flags possible conflicts for a person to clear.'],
      ['Will it give advice to our clients?', 'No. It collects information and answers process questions such as documents needed or next steps. Advice comes from your fee earners.'],
    ],
  },
  'financial-services': {
    title: 'Faster onboarding and claims — with every check kept.',
    intro: 'Onboarding flows, claims automation and client portals built for advisers, NBFCs and fintechs in India, the UAE and the UK.',
    question: 'How can AI help a financial services firm?',
    answer:
      'AI collects documents, runs the checks you already require and keeps clients updated on chat, so onboarding and claims move in days, not weeks. Every decision stays with your team.',
    liveIn: 'About 8 weeks',
    worksWith: 'Your core system · CRM · KYC provider',
    constraints: [
      ['Onboarding stalls on missing documents.', 'Guided document collection with checks as files arrive.'],
      ['Claims and requests are re-keyed by hand.', 'Claims read, checked and routed automatically.'],
      ['Regulators expect a full audit trail.', 'Every step logged with who, what and when.'],
      ['Clients want updates without calling.', 'Status updates on WhatsApp and email.'],
    ],
    stages: [
      ['Apply', 'Onboarding flow', 'Guided forms and uploads', 'KYC checks built in', 'working'],
      ['Verify', 'Document checks', 'Reads and checks documents', 'Flags gaps early', 'working'],
      ['Serve', 'Client portal', 'Statements and requests', 'Updates on chat', 'would'],
      ['Claim', 'Claims automation agent', 'Claims routed by type', 'Status updates', 'working'],
      ['Report', 'Dashboards', 'Turnaround and backlog', 'Audit exports', 'would'],
    ],
    segments: [
      ['Advisers', 'More clients per adviser.', 'Onboarding · CRM · reporting', 'handshake'],
      ['NBFCs', 'Faster decisions, fewer errors.', 'Document checks · workflows', 'building'],
      ['Fintechs', 'Ship features without growing ops.', 'APIs · automation · data', 'code'],
      ['Insurers & brokers', 'Claims routed and tracked from the first message.', 'Claims agent · portal', 'chart'],
    ],
    integrations: [
      ['Core & CRM', ['Salesforce', 'HubSpot', 'Core system via API']],
      ['Identity & KYC', ['DigiLocker', 'KYC provider via API']],
      ['Messaging', ['WhatsApp Business API', 'Email', 'SMS']],
      ['Documents', ['DocuSign', 'Google Drive', 'SharePoint']],
    ],
    compliance: [
      ['India', 'RBI KYC directions · DPDP Act', 'KYC steps and consent logged for every client.'],
      ['UK', 'FCA Consumer Duty · UK GDPR', 'Clear communications and a full audit trail.'],
      ['UAE', 'Central Bank consumer protection · PDPL', 'Data kept in-region with role-based access.'],
    ],
    services: [['automate', 'workflow-automation'], ['automate', 'ai-agent-development'], ['build', 'web-application-development'], ['scale', 'security-compliance'], ['scale', 'api-systems-integration']],
    startWith: 'One onboarding journey first',
    faq: [
      ['Is this allowed under our regulator’s rules?', 'We build the controls: consent records, audit trail, data residency and access rules. Your compliance team reviews and signs off before anything goes live.'],
      ['Does the AI make credit or claims decisions?', 'No. It collects, reads and checks documents and routes each case. Approvals and rejections stay with your staff.'],
      ['Can it use our existing KYC provider?', 'Yes. We connect to DigiLocker or your KYC provider’s API rather than replacing it.'],
      ['Where is client data stored?', 'In the region you choose, encrypted, with role-based access and every access logged.'],
      ['Can we run it alongside our current process?', 'Yes. We run it in parallel on a small share of cases first, so your team can compare before switching over.'],
    ],
  },
  logistics: {
    title: 'Answer every “where is it?” — without a bigger call centre.',
    intro: 'Dispatch agents, live tracking on WhatsApp and data dashboards built for freight forwarders, couriers and 3PLs in India, the UAE and the UK.',
    question: 'How can AI help a logistics company?',
    answer:
      'An AI agent answers dispatch and tracking questions from drivers and customers on WhatsApp, using live shipment data, and hands exceptions to your team. Your dispatchers see every conversation and every handover.',
    liveIn: 'About 3 weeks to pilot',
    worksWith: 'Your TMS · WhatsApp · telematics',
    constraints: [
      ['Many calls only ask “where is my shipment?”.', 'Live tracking answers on WhatsApp from your TMS.'],
      ['Drivers message the night shift with questions.', 'A dispatch agent answers 24/7 and escalates the rest.'],
      ['Data sits in systems that do not talk to each other.', 'One data layer and one dashboard.'],
      ['Proof of delivery goes missing.', 'Photos and signatures captured on chat.'],
    ],
    stages: [
      ['Book', 'Booking on chat', 'Quotes and bookings on WhatsApp', 'Pickup slots', 'would'],
      ['Dispatch', 'Dispatch Q&A agent', 'Answers drivers 24/7', 'Escalates exceptions', 'live'],
      ['Track', 'Live tracking on WhatsApp', 'Status from your TMS', 'Delay alerts', 'live'],
      ['Deliver', 'Proof of delivery', 'Photo and signature on chat', 'Instant to the customer', 'working'],
      ['Report', 'Operations dashboard', 'On-time rate by lane', 'Cost per drop', 'working'],
    ],
    segments: [
      ['Freight forwarders', 'Fewer status calls from shippers.', 'Tracking agent · portal', 'truck'],
      ['Couriers', 'Answers for every parcel, day and night.', 'WhatsApp tracking · POD', 'users'],
      ['3PLs', 'One view of every client’s stock.', 'Dashboards · integrations', 'chart'],
      ['Fleet operators', 'Drivers get answers fast.', 'Dispatch agent · telematics', 'building'],
    ],
    integrations: [
      ['TMS & telematics', ['TMS via API', 'GPS telematics', 'Google Maps']],
      ['Messaging', ['WhatsApp Business API', 'SMS', 'Email']],
      ['Data', ['BigQuery', 'Power BI', 'Google Sheets']],
      ['CRM', ['HubSpot', 'Zoho CRM']],
    ],
    compliance: [
      ['UK', 'UK GDPR — driver location data', 'Location used only during shifts; drivers informed.'],
      ['India', 'DPDP Act — consignee data', 'Phone numbers used only for delivery updates.'],
      ['UAE', 'PDPL and TDRA messaging rules', 'Updates only to opted-in numbers.'],
    ],
    services: [['automate', 'ai-agent-development'], ['automate', 'whatsapp-ai-chatbot'], ['scale', 'data-engineering'], ['scale', 'bi-analytics-dashboards'], ['scale', 'api-systems-integration']],
    startWith: 'One depot or lane as a pilot',
    faq: [
      ['Can it read tracking data from our TMS?', 'Yes, if your TMS has an API or a regular data export. If not, we start from telematics or a shared sheet while the connection is built.'],
      ['Will drivers have to install a new app?', 'No. The dispatch agent works on WhatsApp, which drivers already have on their phones, and takes photos and signatures for proof of delivery.'],
      ['What happens when a delivery goes wrong?', 'The agent hands the exception to your team with the full conversation and shipment details, so nobody has to ask twice.'],
      ['Are we allowed to use driver location data?', 'Location is used only during shifts, and drivers are told what is collected and why. Your HR or legal team signs off the notice.'],
      ['Can it give customers delivery slots and ETAs?', 'It shares the ETA and slot your TMS holds and sends a delay alert when that changes. It does not promise times your system does not show.'],
    ],
  },
  'hospitality-travel': {
    title: 'More direct bookings, fewer commission fees.',
    intro: 'Booking and upsell assistants, multi-language guest chat and websites built for hotels, tour operators and venues in India, the UAE and the UK.',
    question: 'How can AI help a hotel or travel business?',
    answer:
      'A booking assistant answers guests in their language on WhatsApp and your website, checks live availability and takes direct bookings and upsells, so fewer bookings go through commission-charging platforms.',
    liveIn: 'About 5 weeks',
    worksWith: 'Your booking engine · WhatsApp · website',
    constraints: [
      ['Guests ask questions at all hours, in many languages.', 'Multi-language guest chat that answers 24/7.'],
      ['Platforms take a big commission on every booking.', 'A direct-booking assistant on your own site and WhatsApp.'],
      ['Upsells depend on whoever is at the desk.', 'Upgrades and extras offered at the right moment.'],
      ['Reviews decide the next booking.', 'Review requests sent after every stay.'],
    ],
    stages: [
      ['Discover', 'Website & GEO', 'Pages AI search can quote', 'Fast mobile booking', 'working'],
      ['Book', 'Booking and upsell assistant', 'Live availability on chat', 'Extras at booking', 'working'],
      ['Stay', 'Multi-language guest chat', 'Requests routed to staff', 'Answers in the guest’s language', 'would'],
      ['Review', 'Review requests', 'Asks after checkout', 'Alerts on low scores', 'would'],
      ['Return', 'Repeat-guest offers', 'Offers by stay history', 'Birthday and season offers', 'would'],
    ],
    segments: [
      ['Hotels', 'More direct bookings, fewer fees.', 'Booking assistant · website', 'building'],
      ['Tour operators', 'Enquiries answered while they are hot.', 'Enquiry agent · CRM', 'users'],
      ['Venues', 'Events booked without email ping-pong.', 'Booking · deposits · reminders', 'key'],
      ['Serviced apartments', 'Guests helped without a front desk.', 'Guest chat · check-in', 'handshake'],
    ],
    integrations: [
      ['Booking engine', ['Booking engine via API', 'Channel manager']],
      ['Messaging', ['WhatsApp Business API', 'Instagram DMs', 'Email']],
      ['Payments', ['Stripe', 'Razorpay', 'Payment links']],
      ['Reviews', ['Google Business Profile', 'Tripadvisor']],
    ],
    compliance: [
      ['UK', 'PECR for marketing messages', 'Offers only after opt-in at booking.'],
      ['UAE', 'PDPL — guest data', 'Guest data deleted after your retention period.'],
      ['India', 'DPDP Act — consent', 'Consent captured at booking with clear purposes.'],
    ],
    services: [['automate', 'whatsapp-ai-chatbot'], ['build', 'website-development'], ['grow', 'geo-ai-search'], ['grow', 'email-whatsapp-marketing'], ['automate', 'voice-ai-agents']],
    startWith: 'Direct booking on WhatsApp first',
    faq: [
      ['Does it connect to our booking engine and channel manager?', 'It reads live availability and rates through your booking engine’s API, so it never sells a room or slot you do not have.'],
      ['Will direct offers break our rate parity with the platforms?', 'It shows only the rates and offers you set. Any direct-booking perks are your choice, and we set them up to fit your contracts.'],
      ['Can guests make requests during their stay?', 'Yes. Requests such as housekeeping or late checkout go to the right team, who reply on the same chat.'],
      ['What if a guest writes in a language our staff do not speak?', 'The assistant replies in the guest’s language. Anything it hands to staff comes with a translation.'],
      ['Can guests pay a deposit on chat?', 'Yes, through Stripe, Razorpay or a payment link. The booking is confirmed once payment arrives.'],
    ],
  },
  'saas-technology': {
    title: 'Ship the roadmap faster — and grow usage while you do.',
    intro: 'Dedicated product teams, AI features and usage-based growth loops built for B2B software companies in India, the UAE and the UK.',
    question: 'How does growthpilot.ai help SaaS companies?',
    answer:
      'We add a dedicated product pod that ships every two weeks, build AI features into your product and set up growth loops based on how customers actually use it. You keep the code, the repos and the roadmap decisions.',
    liveIn: 'Profiles in 2 days',
    worksWith: 'Your repos · cloud · product analytics',
    constraints: [
      ['The roadmap is longer than the team.', 'A dedicated pod that ships from week one.'],
      ['Customers expect AI features now.', 'AI features with evaluation and guardrails.'],
      ['Legacy code slows every release.', 'Modernisation without downtime.'],
      ['Growth depends on usage, not just sign-ups.', 'Product analytics and in-app nudges.'],
    ],
    stages: [
      ['Build', 'Dedicated product team', 'Pods of 3–8 people', 'Ships every two weeks', 'live'],
      ['Modernise', 'Platform rebuild', 'Zero-downtime cut-over', 'CI/CD and tests', 'live'],
      ['Add AI', 'AI features', 'Agents and RAG in-product', 'Evaluation built in', 'working'],
      ['Grow', 'Usage-based growth loops', 'Activation nudges', 'Expansion signals to sales', 'would'],
      ['Scale', 'Cloud & cost', 'Autoscaling', 'Cost per customer tracked', 'working'],
    ],
    segments: [
      ['B2B SaaS', 'A roadmap that ships on time.', 'Product pod · QA · DevOps', 'code'],
      ['Platforms & marketplaces', 'Scale without rewrites.', 'Architecture · cloud · data', 'blocks'],
      ['Fintech & health tech', 'Features that pass audits.', 'Security · compliance · AI', 'chart'],
      ['Agencies & studios', 'Extra senior hands when needed.', 'Dedicated engineers · hour bank', 'users'],
    ],
    integrations: [
      ['Code & delivery', ['GitHub', 'GitLab', 'Jira', 'Linear']],
      ['Cloud', ['AWS', 'Azure', 'Google Cloud']],
      ['Analytics', ['Mixpanel', 'Amplitude', 'GA4']],
      ['Billing', ['Stripe', 'Chargebee']],
    ],
    compliance: [
      ['UK', 'UK GDPR · SOC 2 readiness', 'Access controls and audit logs from day one.'],
      ['India', 'DPDP Act — processor duties', 'Data processing agreement and breach process in place.'],
      ['UAE', 'PDPL — cross-border transfers', 'Data residency options per customer.'],
    ],
    services: [['build', 'saas-product-development'], ['build', 'legacy-modernization'], ['automate', 'generative-ai-development'], ['scale', 'devops-ci-cd'], ['build', 'qa-testing']],
    startWith: 'One pod, one sprint to start',
    faq: [
      ['Who owns the code and IP?', 'You do, from the first commit. Everything lives in your repos and cloud accounts.'],
      ['How does the pod work with our engineers?', 'Same stand-ups, same Jira or Linear board, same code review rules. The pod works inside your team, not beside it.'],
      ['How do you stop AI features giving wrong answers?', 'Every AI feature ships with an evaluation set, guardrails and logging, so you see where it fails before customers do.'],
      ['Can you modernise without downtime?', 'We move one piece at a time behind the existing system and cut over only when the new path is tested.'],
      ['Can we scale the pod up or down?', 'Yes. The pod grows or shrinks with the roadmap, with a notice period agreed at the start.'],
    ],
  },
}

function draft(ind: Industry, p: Pack): IndustryDetail {
  return {
    hero: { title: p.title, intro: p.intro, image: ind.image },
    shortAnswer: {
      question: p.question,
      answer: p.answer,
      facts: [
        { label: 'Live in', value: p.liveIn },
        { label: 'Start with', value: p.startWith },
        { label: 'Works with', value: p.worksWith },
      ],
    },
    constraints: {
      title: 'Four realities we design around.',
      intro: `Every decision on this page starts from how ${ind.noun} actually works day to day.`,
      rows: p.constraints,
    },
    stages: {
      title: 'From first contact to repeat business.',
      intro: 'Each stage shows what we build and how far it has gone — honestly marked.',
      items: p.stages.map(([key, title, b1, b2, status]) => ({ key, title, bullets: [b1, b2], status })),
    },
    segments: {
      title: 'Different buyers, different systems.',
      items: p.segments.map(([name, text, services, icon]) => ({ name, text, services, icon })),
    },
    proof: undefined,
    integrations: {
      title: 'Connected to the tools you already use.',
      intro: 'We plug into your systems and channels — no rip-and-replace.',
      groups: p.integrations.map(([name, items]) => ({ name, items })),
    },
    compliance: {
      title: 'Built in where it matters.',
      intro: 'We build the controls; your legal team keeps final sign-off.',
      rows: p.compliance.map(([market, rule, where]) => ({ market, rule, where })),
    },
    services: {
      title: `What ${ind.noun} clients use most.`,
      links: p.services.map(([engine, slug]) => ({ engine, slug })),
    },
    faq: {
      title: `${ind.name} questions we hear most.`,
      items: p.faq.map(([q, a]) => ({ q, a })),
    },
    cta: {
      eyebrow: 'Free audit',
      title: `Send us how ${ind.noun} enquiries reach you today. We’ll show where customers slip away.`,
      intro: 'Within three business days you get a one-page report: response times, drop-off by stage and the three fixes worth doing first.',
      primary: { label: 'Get a free audit', href: '/contact?topic=funnel-audit#contact-form' },
      send: [
        { label: 'Send', text: 'A CSV or screenshot of last month’s enquiries' },
        { label: 'Get', text: 'A one-page report in 3 days' },
        { label: 'Cost', text: 'Free · NDA on request' },
      ],
    },
  }
}

export const industryDetails: Record<IndustrySlug, IndustryDetail> = Object.fromEntries(
  industries.map((ind) => [ind.slug, ind.slug === 'real-estate' ? realEstate : draft(ind, packs[ind.slug as keyof typeof packs])]),
) as Record<IndustrySlug, IndustryDetail>
