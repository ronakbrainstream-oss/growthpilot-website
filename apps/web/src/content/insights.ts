/**
 * Insights copy — Figma "Insights listing — Desktop 1440 (/insights)" and "Insights article — Desktop 1440
 * (TEMPLATE /insights/[slug])". The cost article is the Figma copy; the other articles are DUMMY drafts.
 * DUMMY (Figma dev notes): all costs, counts, readers, authors (fictional — real staff + consent before launch),
 * reviewers, sources and playbook files. Numbers must come from real logs before publishing.
 * LAUNCH CHECK: the playbook files do not exist yet; the newsletter has no provider (sign-up is not saved).
 */
import type { Img } from './service-details'
import type { SolutionSlug } from './solutions'

export type TopicKey = 'ai-automation' | 'growth' | 'build' | 'cloud-data' | 'playbooks'

/** Same keys as the Resources mega menu (`/insights?topic=…`). */
export const topics: { key: TopicKey; label: string }[] = [
  { key: 'ai-automation', label: 'AI & automation' },
  { key: 'growth', label: 'Growth' },
  { key: 'build', label: 'Build' },
  { key: 'cloud-data', label: 'Cloud & data' },
  { key: 'playbooks', label: 'Playbooks' },
]

export const topicLabel = (key: TopicKey) => topics.find((t) => t.key === key)!.label

export type Author = { name: string; role: string; initials: string; bio: string }

export const authors = {
  meera: {
    name: 'Meera Iyer',
    role: 'Head of AI delivery',
    initials: 'MI',
    bio: 'Has shipped 18 production agents for clinics, brokerages and logistics firms. Writes about what AI actually costs.',
  },
  rohan: { name: 'Rohan Shah', role: 'Growth lead', initials: 'RS', bio: 'Runs search, ads and GEO programmes for clients in the UAE and UK. Writes about what moves revenue.' },
  vikram: { name: 'Vikram Nair', role: 'Cloud lead', initials: 'VN', bio: 'Moves platforms to the cloud without downtime. Writes about load, cost and uptime.' },
  ananya: { name: 'Ananya Rao', role: 'Product engineering lead', initials: 'AR', bio: 'Builds portals and internal tools that remove manual work. Writes about scope and delivery.' },
  rahul: { name: 'Dr. Rahul K.', role: 'Founder, Helix Health (guest)', initials: 'RK', bio: 'Runs a six-clinic group in India and moved bookings to WhatsApp in 2026.' },
} satisfies Record<string, Author>

export type Block =
  | { type: 'h2'; id: string; text: string }
  | { type: 'p'; text: string }
  | { type: 'table'; head: string[]; rows: string[][]; note?: string }
  | { type: 'quote'; text: string; source: string }
  | { type: 'figure'; image: Img; caption: string }
  | { type: 'note'; label: string; items: string[] }
  | { type: 'steps'; items: string[] }

export type Article = {
  slug: string
  topic: TopicKey
  /** Label after the topic in the article eyebrow, e.g. "Cost teardown". */
  kind: string
  title: string
  /** Shorter title for "Most read". */
  shortTitle?: string
  /** <title> tag when the headline is too long for search results (≤ 43 characters). */
  seoTitle?: string
  excerpt: string
  author: Author
  published: { iso: string; label: string }
  updated?: { iso: string; label: string }
  readMinutes: number
  image: Img
  caption: string
  tags: string[]
  shortAnswer: string
  body: Block[]
  faq: { q: string; a: string }[]
  sources: string[]
  /** Right-rail related solution (CMS relation). */
  solution: SolutionSlug
}

export const reviewer = 'Arjun Mehta, Co-founder'

const img = (src: string, alt: string, height = 1200): Img => ({ src, alt, width: 1800, height })

const cost: Article = {
  slug: 'whatsapp-ai-agent-cost-per-year',
  seoTitle: 'WhatsApp AI agent cost for SMEs, per year',
  topic: 'ai-automation',
  kind: 'Cost teardown',
  title: 'WhatsApp AI agents for SMEs: what it really costs to run one for a year',
  shortTitle: 'WhatsApp AI agents for SMEs: what a year really costs',
  excerpt: 'Real numbers from 18 agents in production — model costs, WhatsApp fees, the hours people still spend, and where the money comes back.',
  author: authors.meera,
  published: { iso: '2026-11-03', label: '3 Nov 2026' },
  updated: { iso: '2026-11-24', label: '24 Nov 2026' },
  readMinutes: 12,
  image: img('/images/insights/agent-cost.jpg', 'Printed cost table with a pen, a calculator and a laptop on a wooden desk'),
  caption: 'Where the cost review happens: one table, a year of agent logs.',
  tags: ['whatsapp', 'ai agent', 'cost', 'pricing', 'roi'],
  shortAnswer:
    'For a small business, a WhatsApp AI agent typically costs a one-time set-up plus ₹18,000–₹45,000 a month to run (about £170–£420 or AED 800–1,900). Most of our clients earned it back within 4 months — mainly from leads that used to go unanswered.',
  body: [
    { type: 'h2', id: 'full-year-cost', text: 'The full-year cost, line by line' },
    {
      type: 'p',
      text: 'We pulled twelve months of invoices and logs from 18 agents we run for clients in India, the UAE and the UK. Four costs show up every month; one shows up only at the start.',
    },
    {
      type: 'table',
      head: ['Cost', 'Typical monthly', 'Share'],
      rows: [
        ['AI model usage', '₹6,000–₹15,000', '33%'],
        ['WhatsApp conversation fees', '₹4,000–₹12,000', '26%'],
        ['Hosting, monitoring, logs', '₹3,000–₹6,000', '14%'],
        ['Monthly tuning (our retainer)', '₹5,000–₹12,000', '27%'],
      ],
      note: 'Ranges cover the middle 80% of agents. Exchange rates as of 1 Nov 2026.',
    },
    { type: 'h2', id: 'money-comes-back', text: 'Where the money comes back' },
    {
      type: 'p',
      text: 'The return almost never came from replacing people. It came from three places: replies after office hours, fewer no-shows, and staff hours moved from repetitive chats to real conversations.',
    },
    { type: 'quote', text: '“62% of the leads our agents answered arrived outside office hours. Before, nobody saw them until the next morning.”', source: 'From our 2026 agent logs' },
    {
      type: 'figure',
      image: img('/images/insights/cost-review.jpg', 'Laptop and printed charts being reviewed with a pen'),
      caption: 'A month of agent costs, reviewed line by line — model, messaging, hosting and tuning.',
    },
    { type: 'h2', id: 'got-wrong', text: 'What we got wrong' },
    {
      type: 'note',
      label: 'Honest note',
      items: [
        'We under-estimated WhatsApp fees for clinics that send reports — they doubled in month two.',
        'Two agents launched without a spending cap. One ran 3× over budget for a week.',
        'Arabic replies needed human review longer than we planned.',
      ],
    },
    { type: 'h2', id: 'keep-costs-down', text: 'How to keep costs down' },
    {
      type: 'steps',
      items: [
        'Set a monthly spending cap on day one.',
        'Answer simple questions from rules, not the AI model.',
        'Batch reports and reminders into fewer conversations.',
        'Review the top 20 conversations every week.',
      ],
    },
  ],
  // Answer 1 from Figma; 2–3 DUMMY drafts.
  faq: [
    { q: 'Is there a cheaper option than an AI agent?', a: 'Yes — a rules-based WhatsApp flow costs roughly a third and works when the questions are always the same.' },
    {
      q: 'Do WhatsApp fees differ by country?',
      a: 'Yes. WhatsApp charges per conversation, and the rate depends on the customer’s country and the type of message. Marketing messages cost the most; replies within 24 hours of a customer message cost the least.',
    },
    { q: 'Can we cap the AI bill?', a: 'Yes. Set a monthly spending limit with the model provider and an alert at 80%. When the cap is reached, the agent falls back to rules and hands over to a person.' },
  ],
  sources: [
    'growthpilot agent logs, Jan–Oct 2026 (18 agents, anonymised)',
    'WhatsApp Business Platform pricing pages, checked 1 Nov 2026',
    'Model provider price lists, checked 1 Nov 2026',
  ],
  solution: 'clinic-booking-assistant',
}

/** DUMMY drafts — short bodies so every card and menu link opens a real page. */
type Draft = Omit<Article, 'body' | 'faq' | 'sources' | 'caption'> & {
  caption?: string
  sections: [string, string, string][]
  faq: [string, string][]
  sources: string[]
}

const drafts: Draft[] = [
  {
    slug: 'missed-calls-most-expensive-leak',
    seoTitle: 'Missed calls: measure your biggest leak',
    topic: 'growth',
    kind: 'Guide',
    title: 'Missed calls are your most expensive leak — how to measure yours in a week',
    shortTitle: 'Missed calls are your most expensive leak',
    excerpt: 'A one-week method to count missed calls and slow replies, and put a monthly cost on them before you spend anything on fixes.',
    author: authors.rohan,
    published: { iso: '2026-11-18', label: '18 Nov 2026' },
    readMinutes: 7,
    image: img('/images/insights/missed-calls.jpg', 'Hand dialling a desk phone next to a keyboard'),
    tags: ['missed calls', 'lead response', 'audit', 'phone'],
    shortAnswer:
      'Count every call and message for one week, note which were missed or answered after an hour, and multiply by your average deal value and close rate. Most businesses we audit lose 15–30% of enquiries this way — usually after 6 pm and at weekends.',
    sections: [
      ['day-one', 'Day 1: switch on the counters', 'Turn on call logs in your phone system and export WhatsApp and web-form timestamps. You only need the time each enquiry arrived and the time someone first replied.'],
      ['the-maths', 'Day 7: do the maths', 'Missed or late enquiries × close rate × average deal value = the monthly leak. Use your own close rate, not an industry average.'],
      ['what-next', 'What to fix first', 'If most misses happen after hours, an auto-reply or an AI agent pays back fastest. If they happen during the day, it is a staffing or routing problem first.'],
    ],
    faq: [
      ['Do I need new software to measure this?', 'No. Phone logs, WhatsApp exports and your form inbox are enough for a one-week audit.'],
      ['What counts as a slow reply?', 'For most consumer enquiries, anything over an hour. For property and healthcare, anything over 5 minutes loses bookings.'],
    ],
    sources: ['growthpilot lead-response audits, 2025–2026 (anonymised)'],
    solution: 'real-estate-lead-bot',
  },
  {
    slug: 'chatbot-workflow-or-agent',
    seoTitle: 'Chatbot, workflow or AI agent? How to pick',
    topic: 'ai-automation',
    kind: 'Decision guide',
    title: 'Chatbot, workflow or agent? A decision guide with real examples',
    shortTitle: 'Chatbot, workflow or agent? A decision guide',
    excerpt: 'Three ways to automate conversations, what each costs and when each one is the right call — with examples from clients.',
    author: authors.meera,
    published: { iso: '2026-11-12', label: '12 Nov 2026' },
    readMinutes: 9,
    image: img('/images/services/ai-agent-development.jpg', 'Smartphone on a table showing a chat assistant', 1200),
    tags: ['chatbot', 'workflow', 'ai agent', 'automation'],
    shortAnswer:
      'Use a rules-based chatbot when the questions are always the same, a workflow when the job is moving data between systems, and an AI agent when people ask in their own words and the answer depends on live data. Many good systems combine all three.',
    sections: [
      ['chatbot', 'When a chatbot is enough', 'Fixed menus and FAQ answers. Cheapest to run and easiest to test — but it breaks when people type freely.'],
      ['workflow', 'When you need a workflow', 'No conversation at all: a form fills a CRM, an invoice triggers a reminder. Tools like n8n do this reliably.'],
      ['agent', 'When an agent pays off', 'Free-text questions, several languages and answers that depend on live data — bookings, stock, tracking.'],
    ],
    faq: [
      ['Is an AI agent always better?', 'No. It costs more to run and needs monitoring. Use it where free-text questions are common.'],
      ['Can we start with a chatbot and upgrade?', 'Yes. Most of the integration work carries over to an agent later.'],
    ],
    sources: ['growthpilot project records, 2024–2026'],
    solution: 'order-tracking-assistant',
  },
  {
    slug: 'clinic-no-shows-whatsapp-reminders',
    seoTitle: 'Cutting clinic no-shows with WhatsApp',
    topic: 'ai-automation',
    kind: 'Case note',
    title: 'How a clinic group cut no-shows by a third with WhatsApp reminders',
    excerpt: 'What changed when a six-clinic group moved reminders and reschedules to WhatsApp — told by the founder.',
    author: authors.rahul,
    published: { iso: '2026-11-05', label: '5 Nov 2026' },
    readMinutes: 6,
    image: img('/images/cases/helix-health.jpg', 'Modern medical centre reception with curved white columns', 1202),
    tags: ['healthcare', 'no-shows', 'whatsapp', 'reminders'],
    shortAnswer:
      'Helix Health sent reminders 24 hours and 2 hours before each appointment on WhatsApp, with a one-tap reschedule. No-shows fell 35% in 90 days because patients who could not come said so early — and the slot was offered to someone else.',
    sections: [
      ['before', 'Where we started', 'One in five appointments ended as a no-show. Reception called patients the day before, when they had time.'],
      ['what-changed', 'What changed', 'Reminders went out automatically, in the patient’s language, with a reschedule button. Freed slots went back on the live diary.'],
      ['lessons', 'What I would tell another clinic', 'Keep the messages short, never send medical details in a reminder, and let patients reschedule without calling.'],
    ],
    faq: [
      ['Do patients mind WhatsApp reminders?', 'Very few opted out. Most replied to reschedule rather than ignore the reminder.'],
      ['Is it allowed under health-data rules?', 'Reminders hold no medical details and patients opt in first. Check your local rules with your adviser.'],
    ],
    sources: ['Helix Health booking system, 90 days before and after launch (client-approved)'],
    solution: 'clinic-booking-assistant',
  },
  {
    slug: 'exam-day-load-test-checklist',
    seoTitle: 'Exam-day load-test checklist for edtech',
    topic: 'cloud-data',
    kind: 'Checklist',
    title: 'Exam-day traffic: a load-test checklist for education platforms',
    excerpt: 'The checks we run before every exam season so a twenty-fold traffic spike stays boring.',
    author: authors.vikram,
    published: { iso: '2026-10-29', label: '29 Oct 2026' },
    readMinutes: 8,
    image: img('/images/cases/brightside-academy.jpg', 'Server racks with green status lights in a data centre', 1198),
    tags: ['load testing', 'education', 'cloud', 'uptime'],
    shortAnswer:
      'Test at twice last year’s peak, with realistic exam behaviour — everyone logging in at once and submitting in the last minute. Check auto-scaling, database connections and queues, and keep a rollback plan and an on-call rota for exam week.',
    sections: [
      ['model-traffic', 'Model the real traffic', 'Exams create spikes, not curves: logins in the first two minutes and submissions in the last one.'],
      ['test-the-limits', 'Test the limits, not the average', 'Run at 2× last year’s peak and find what breaks first — usually database connections.'],
      ['exam-week', 'Exam week itself', 'Freeze releases, keep an on-call engineer and watch the queue length, not just the CPU.'],
    ],
    faq: [
      ['How early should we test?', 'Four to six weeks before the season, so there is time to fix what breaks.'],
      ['Does auto-scaling solve it?', 'Only if it scales fast enough. Pre-warm capacity for the exam start time.'],
    ],
    sources: ['growthpilot load-test reports, 2025–2026 (anonymised)'],
    solution: 'order-tracking-assistant',
  },
  {
    slug: 'geo-ai-answers-2026',
    seoTitle: 'AI SEO and GEO in 2026: what actually works',
    topic: 'growth',
    kind: 'Guide',
    title: 'GEO in 2026: getting your brand into AI answers — what actually works',
    shortTitle: 'GEO in 2026: getting your brand into AI answers',
    excerpt: 'What helped clients appear in answers from AI assistants — and what made no difference at all.',
    author: authors.rohan,
    published: { iso: '2026-10-21', label: '21 Oct 2026' },
    readMinutes: 10,
    image: img('/images/insights/geo-search.jpg', 'Laptop screen showing a page of search results'),
    tags: ['geo', 'seo', 'ai search', 'content'],
    shortAnswer:
      'AI assistants quote pages that answer one question clearly, show a date and an author, and are cited elsewhere. Short answer boxes, FAQ schema and real numbers helped our clients most; keyword stuffing and AI-written filler did not.',
    sections: [
      ['what-worked', 'What worked', 'A 40–60 word answer at the top of each page, with the date, the author and the source of every number.'],
      ['what-did-not', 'What made no difference', 'Long keyword lists, thin AI-written pages and “ultimate guides” that answer nothing in particular.'],
      ['measure', 'How to measure it', 'Ask the main assistants your buyers’ real questions every month and record who gets cited.'],
    ],
    faq: [
      ['Is GEO different from SEO?', 'It builds on SEO. The difference is writing answers that can be quoted on their own.'],
      ['How long does it take?', 'We usually see first citations within two to three months of publishing.'],
    ],
    sources: ['growthpilot GEO tracking, Jan–Sep 2026 (anonymised)'],
    solution: 'b2b-export-lead-engine',
  },
  {
    slug: 'onboarding-2-days-not-9',
    seoTitle: 'Client onboarding in 2 days, not 9',
    topic: 'build',
    kind: 'Case note',
    title: 'Onboarding in 2 days, not 9: rebuilding a finance client journey',
    excerpt: 'How a wealth manager replaced paper forms and re-keying with one portal — and what we chose not to build.',
    author: authors.ananya,
    published: { iso: '2026-10-14', label: '14 Oct 2026' },
    readMinutes: 7,
    image: img('/images/cases/meridian-capital.jpg', 'Laptop and printed charts on an office desk', 1202),
    tags: ['onboarding', 'finance', 'portal', 'automation'],
    shortAnswer:
      'Meridian Capital cut client onboarding from 9 days to 2 by moving forms, document uploads and checks into one portal that writes to the CRM and portfolio system. The biggest saving came from not building a mobile app.',
    sections: [
      ['mapping', 'Map the journey first', 'We timed every step. Most of the nine days was waiting for documents and copying data.'],
      ['one-flow', 'One data flow', 'Clients enter data once; the portal checks it and writes it everywhere it is needed.'],
      ['not-built', 'What we did not build', 'A native app. A responsive portal did the same job for a third of the cost.'],
    ],
    faq: [
      ['Is this only for large firms?', 'No. The portal pays back from about 10 new clients a month.'],
      ['What about compliance?', 'Every check still runs and is logged; an adviser approves every client.'],
    ],
    sources: ['Meridian Capital CRM stage timestamps, Q3–Q4 2025 (client-approved)'],
    solution: 'claims-automation-agent',
  },
  {
    slug: 'chat-assistant-privacy-map',
    seoTitle: 'UK GDPR, DPDP, PDPL for chat assistants',
    topic: 'ai-automation',
    kind: 'Explainer',
    title: 'UK GDPR, DPDP and PDPL for chat assistants — a plain-English map',
    excerpt: 'What the UK, Indian and UAE data rules mean for a WhatsApp or website assistant, in plain English.',
    author: authors.meera,
    published: { iso: '2026-10-07', label: '7 Oct 2026' },
    readMinutes: 11,
    image: img('/images/solutions/clinic-booking-try.jpg', 'Smartphone lying on a wooden table with a chat assistant open'),
    tags: ['gdpr', 'dpdp', 'pdpl', 'privacy', 'compliance'],
    shortAnswer:
      'All three laws ask the same basics of a chat assistant: tell people what you collect and why, get consent where needed, keep only what you need, store it securely and delete it on request. This is a map, not legal advice — check with your adviser.',
    sections: [
      ['common-ground', 'The common ground', 'Notice, consent, minimum data, security and deletion on request apply in all three markets.'],
      ['differences', 'Where they differ', 'Data location, breach-reporting times and special rules for health or financial data.'],
      ['checklist', 'A short checklist', 'Opt-in message, privacy link in the first reply, retention period, and a named owner for requests.'],
    ],
    faq: [
      ['Is this legal advice?', 'No. It is a starting map for conversations with your legal adviser.'],
      ['Does WhatsApp handle compliance for us?', 'No. You are still responsible for the data your assistant collects and stores.'],
    ],
    sources: ['UK ICO guidance; India DPDP Act 2023; UAE PDPL (Federal Decree-Law 45/2021) — checked Oct 2026'],
    solution: 'clinic-booking-assistant',
  },
  {
    slug: 'scope-an-ai-agent-in-one-week',
    topic: 'playbooks',
    kind: 'Playbook',
    title: 'How we scope an AI agent in one week',
    excerpt: 'The five-day scoping plan we use before quoting any AI agent — the questions, the data checks and the one metric we agree.',
    author: authors.meera,
    published: { iso: '2026-09-30', label: '30 Sep 2026' },
    readMinutes: 8,
    image: img('/images/services/process-workshop.jpg', 'Team workshop with sticky notes on a glass wall', 1200),
    tags: ['scoping', 'ai agent', 'playbook', 'discovery'],
    shortAnswer:
      'Day 1 agrees the one number to move; days 2–3 audit the conversations and data; day 4 sketches the flow and the handoffs; day 5 turns it into a fixed scope with a price. If the data is not there, we say so before anyone builds anything.',
    sections: [
      ['day-1', 'Day 1: one number', 'Leads answered, bookings, tickets resolved — we agree one and how it is measured.'],
      ['days-2-3', 'Days 2–3: real conversations', 'We read 200 real chats or calls and check the data the agent would need.'],
      ['days-4-5', 'Days 4–5: flow, handoffs, scope', 'The flow, what goes to a person, and a fixed scope with a price.'],
    ],
    faq: [
      ['Is the scoping week paid?', 'It is part of our free AI plan for most projects. Large projects may need a paid discovery.'],
      ['What if the answer is “don’t build”?', 'Then we say so, and you keep the audit.'],
    ],
    sources: ['growthpilot scoping template v4'],
    solution: 'real-estate-lead-bot',
  },
]

function fromDraft(d: Draft): Article {
  const { sections, faq, sources, caption, ...rest } = d
  return {
    ...rest,
    caption: caption ?? rest.excerpt,
    body: sections.flatMap(([id, h, p]) => [
      { type: 'h2', id, text: h },
      { type: 'p', text: p },
    ]),
    faq: faq.map(([q, a]) => ({ q, a })),
    sources,
  }
}

/** Newest first; the first is the featured article (CMS toggle later). */
export const articles: Article[] = [cost, ...drafts.map(fromDraft)].sort((a, b) =>
  a === cost ? -1 : b === cost ? 1 : b.published.iso.localeCompare(a.published.iso),
)

export const featuredSlug = cost.slug
export const articleHref = (slug: string) => `/insights/${slug}`
export const articleBySlug = (slug: string) => articles.find((a) => a.slug === slug)

export const listing = {
  title: 'Field notes from systems we have actually shipped.',
  searchPlaceholder: 'Search articles, guides and teardowns',
  searchNote: 'Every article is reviewed by an engineer who built the thing.',
  pageSize: 9,
}

export const playbooks = {
  title: 'Take the checklist. Keep your email.',
  intro: 'Our working documents, cleaned up. Download straight away — no form.',
  items: [
    { id: 'ai-agent-readiness', title: 'AI agent readiness', text: '24 questions to answer before you build anything', meta: 'PDF · 12 pages' },
    { id: 'lead-response-audit', title: 'Lead-response audit', text: 'Measure how fast you answer — and what it costs you', meta: 'Sheet + guide · 6 pages' },
    { id: 'website-rebuild-brief', title: 'Website rebuild brief', text: 'The one-page brief that keeps a rebuild on time', meta: 'DOC · 4 pages' },
  ],
}

/** "Most read this month" — DUMMY order. */
export const mostRead = [
  'whatsapp-ai-agent-cost-per-year',
  'chatbot-workflow-or-agent',
  'geo-ai-answers-2026',
  'missed-calls-most-expensive-leak',
  'chat-assistant-privacy-map',
]

export const newsletter = {
  eyebrow: 'The monthly note',
  title: 'One email a month. What worked, with numbers.',
  intro: 'Read by 3,400 founders and operators in India, the UAE and the UK.',
  note: 'No spam. Unsubscribe in one click.',
}

export const articleRail = {
  audit: {
    eyebrow: 'Free · 2 weeks',
    title: 'How many leads are you missing?',
    text: 'Our lead-response audit measures it — before you spend anything on AI.',
    cta: { label: 'Get the audit', href: '/contact?topic=funnel-audit#contact-form' },
  },
}

export const articleCta = {
  title: 'Want these numbers for your business?',
  intro: '15 minutes, your lead volume and your channels — we will estimate cost and payback before you decide anything.',
}
