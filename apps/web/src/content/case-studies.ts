/**
 * Case study detail copy — Figma "Case study detail — Desktop 1440 (TEMPLATE /work/[slug] — Northpeak Realty)".
 * Northpeak is the Figma copy; the other six cases are DUMMY drafts (docs/generated/dummy-data-register.md).
 * Every number here is DUMMY until the client approves it — the page promises "client-approved" numbers.
 * One case per card on /work (src/content/work.ts) — slugs must match.
 */
import { cases, type CaseStudy } from './work'

export type CaseDetail = {
  slug: string
  industryLabel: string
  engineTag: string
  engagementTag: string
  title: string
  intro: string
  caption: string
  facts: { label: string; value: string }[]
  shortAnswer: { question: string; answer: string; facts: { label: string; value: string }[] }
  results: {
    metrics: { value: string; label: string; before: string; window: string; source: string }[]
    didNotMove: string
  }
  problem: { title: string; intro: string; points: { value: string; title: string; text: string }[] }
  built: { title: string; columns: { label: string; items: string[] }[]; rule: string }
  timeline: { title: string; steps: { when: string; title: string; text: string }[]; changes: { title: string; text: string }[] }
  quote: { text: string; author: string; initials: string; note: string }
  stack: { groups: { label: string; items: string[] }[]; team: { role: string; text: string; time: string }[] }
  cta: { title: string; intro: string }
}

export const caseMeta = { updated: { iso: '2026-11-30', label: '30 Nov 2026' }, reviewer: 'Arjun Mehta, Co-founder' }

const northpeak: CaseDetail = {
  slug: 'northpeak-realty',
  industryLabel: 'Real estate',
  engineTag: 'Automate — AI',
  engagementTag: 'Fixed project → retainer',
  title: 'Northpeak Realty: every portal lead answered in under 5 seconds.',
  intro:
    'A 38-agent brokerage was losing buyers to faster rivals while leads waited hours for a call-back. We put a WhatsApp AI agent on every listing, wired it to HubSpot and let it book viewings — live in 6 weeks.',
  // Figma caption describes an agent photo; the stand-in photo is a show apartment, so the caption matches it.
  caption: 'A Northpeak show apartment. Hot leads now arrive pre-qualified, with the full chat attached.',
  facts: [
    { label: 'Client', value: 'Northpeak Realty · UAE' },
    { label: 'Size', value: '38 agents, 2 offices' },
    { label: 'Engagement', value: '6-week project, then retainer' },
    { label: 'Team', value: '4 people · 1 lead, 2 engineers, QA' },
    { label: 'Live since', value: 'February 2026' },
  ],
  shortAnswer: {
    question: 'How did Northpeak Realty answer every lead in under 5 seconds?',
    answer:
      'Northpeak, a 38-agent brokerage in the UAE, put a WhatsApp AI agent on every listing, connected to HubSpot and the team’s calendar. The agent replies in seconds, qualifies buyers and books viewings. Viewings booked rose 41% in 60 days, and the system went live in 6 weeks.',
    facts: [
      { label: 'First reply', value: 'Under 5 seconds' },
      { label: 'Viewings', value: '+41% in 60 days' },
      { label: 'Live in', value: '6 weeks' },
    ],
  },
  results: {
    metrics: [
      { value: '<5 sec', label: 'First reply to a new lead', before: '3 h 40 min median', window: '2,180 leads · Mar–Apr 2026', source: 'WhatsApp API message timestamps' },
      { value: '41%', label: 'More viewings booked', before: '126 → 178 a month', window: '60 days before vs 60 days after', source: 'HubSpot viewing records' },
      { value: '3.4×', label: 'Listing-page visits from chat', before: 'Links shared by the agent', window: 'First 60 days live', source: 'GA4, tagged WhatsApp links' },
      { value: '6 wks', label: 'Kick-off to live', before: 'Plan said 8 weeks', window: '5 Jan → 16 Feb 2026', source: 'Signed go-live note' },
    ],
    didNotMove: 'Lead volume. The portals send the same number of leads as before — Northpeak simply stopped losing them.',
  },
  problem: {
    title: 'Leads waited hours. Buyers didn’t.',
    intro:
      'Northpeak’s listings were strong. Their response time was not — and in a market where buyers message five agencies at once, the first reply usually wins.',
    points: [
      { value: '62%', title: 'of portal leads arrived outside office hours', text: 'Evenings and weekends — exactly when buyers browse.' },
      { value: '~2 hrs', title: 'a day per agent on chats that went nowhere', text: 'No budget, wrong area or just browsing.' },
      { value: '0', title: 'owners for follow-up after the first call', text: 'Warm leads went cold in shared inboxes.' },
    ],
  },
  built: {
    title: 'One agent, four systems, no new app for the team.',
    columns: [
      { label: 'Sources', items: ['Property Finder', 'Bayut', 'Website enquiries', 'Instagram ads'] },
      { label: 'WhatsApp AI agent', items: ['Answers from live listings', 'Asks budget, area, timeline', 'Scores buying intent', 'Replies in English & Arabic'] },
      { label: 'HubSpot CRM', items: ['Contact + score saved', 'Auto-assigned by project and by language', 'Full chat history'] },
      { label: 'Agent + calendar', items: ['Viewing booked with map pin', 'Reminders 24 h and 2 h before', 'Agent alerted on hot leads', 'No-show follow-up'] },
    ],
    rule: 'Human handoff: price negotiation, complaints or anything the agent is unsure about goes to a named Northpeak agent within 2 minutes — with the full chat attached.',
  },
  timeline: {
    title: 'Six weeks, three changes of mind.',
    steps: [
      { when: 'Week 1', title: 'Discovery + data audit', text: 'Mapped 4 lead sources, cleaned 9,400 CRM contacts, agreed what “qualified” means.' },
      { when: 'Weeks 2–3', title: 'Build the agent + CRM link', text: 'Listing feed, qualification flow, HubSpot routing, calendar booking.' },
      { when: 'Weeks 4–5', title: 'Pilot on 2 projects', text: 'Real leads, agents reviewing every chat, daily fixes.' },
      { when: 'Week 6', title: 'Full launch + handover', text: 'All listings live, team trained, dashboard and runbook handed over.' },
    ],
    changes: [
      { title: 'Dropped voice calls', text: 'We planned an AI phone line. The pilot showed buyers here prefer WhatsApp. Cutting it saved 2 weeks.' },
      { title: 'Arabic gets a human check', text: 'Fully automatic Arabic replies were not good enough. Arabic chats now get a quick agent review.' },
      { title: 'Re-tuned lead scoring', text: 'Version 1 over-scored investors. Three weeks of agent feedback fixed it.' },
    ],
  },
  quote: {
    text: '“Our agents stopped chasing cold leads. They now spend the day in viewings — and the agent tells us which buyers are serious before we pick up the phone.”',
    author: 'Omar A. — Owner, Northpeak Realty',
    initials: 'OA',
    note: 'Quote approved by the client · video version on request',
  },
  stack: {
    groups: [
      { label: 'Channel', items: ['WhatsApp Business API', 'Website chat widget'] },
      { label: 'AI', items: ['LLM with listing retrieval (RAG)', 'Guardrails + human review'] },
      { label: 'Systems', items: ['HubSpot CRM', 'Google Calendar', 'Property Finder + Bayut lead feeds'] },
      { label: 'Run', items: ['Cloud hosting in-region', 'Monitoring + weekly quality report'] },
    ],
    team: [
      { role: 'Delivery lead', text: 'Owned scope, weekly demo, client sign-off', time: '6 wks + retainer' },
      { role: 'AI engineer', text: 'Agent, prompts, retrieval, guardrails', time: '6 wks' },
      { role: 'Integration engineer', text: 'HubSpot, calendar, portal feeds', time: '5 wks' },
      { role: 'QA + conversation review', text: 'Tested 600+ real chats before launch', time: '3 wks' },
    ],
  },
  cta: { title: 'Losing leads after hours?', intro: 'In 15 minutes we will tell you whether an agent like this fits your team — and what it would take.' },
}

/** DUMMY pack — the parts that differ per case; the rest is filled by draftCase(). */
type Pack = {
  slug: string
  industryLabel: string
  engineTag: string
  engagementTag: string
  headline: string
  intro: string
  caption: string
  size: string
  engagement: string
  team: string
  liveSince: string
  question: string
  answer: string
  metrics: CaseDetail['results']['metrics']
  didNotMove: string
  problemTitle: string
  problemIntro: string
  points: [string, string, string][]
  builtTitle: string
  columns: [string, string[]][]
  rule: string
  steps: [string, string, string][]
  changes: [string, string][]
  quote: string
  author: string
  initials: string
  groups: [string, string[]][]
  roles: [string, string, string][]
  ctaTitle: string
}

const packs: Pack[] = [
  {
    slug: 'kestrel-logistics',
    industryLabel: 'Logistics',
    engineTag: 'Automate — AI',
    engagementTag: 'Pilot → retainer',
    headline: 'Kestrel Logistics: dispatch questions answered by an AI agent, not a call centre.',
    intro: 'A UK haulier’s dispatch desk was buried in “where is my driver?” messages. We built an AI agent that answers drivers and customers from live tracking data — piloted in 3 weeks.',
    caption: 'Kestrel moves containers from UK ports. Most dispatch questions are now answered before a person sees them.',
    size: '240 drivers, 3 depots',
    engagement: '3-week pilot, then retainer',
    team: '3 people · 1 lead, 1 engineer, QA',
    liveSince: 'May 2026',
    question: 'How did Kestrel Logistics automate dispatch questions?',
    answer: 'Kestrel, a UK haulier with 240 drivers, connected an AI agent to its tracking system and WhatsApp. The agent answers routine driver and customer questions from live data and hands exceptions to the night shift. It now resolves 68% of dispatch tickets, and the pilot was live in 3 weeks.',
    metrics: [
      { value: '68%', label: 'Tickets resolved by the agent', before: '0% — all manual', window: '90 days after launch', source: 'Helpdesk ticket tags' },
      { value: '−52%', label: 'Night-shift message backlog', before: '310 open messages at 6 am', window: '60 days before vs after', source: 'Helpdesk queue reports' },
      { value: '<1 min', label: 'Median first reply', before: '24 min median', window: '4,800 messages · Jun 2026', source: 'WhatsApp API timestamps' },
      { value: '3 wks', label: 'Kick-off to pilot', before: 'Plan said 4 weeks', window: '7 Apr → 28 Apr 2026', source: 'Signed pilot note' },
    ],
    didNotMove: 'Headcount. The dispatch team stayed the same size — it now spends its time on breakdowns and re-routes.',
    problemTitle: 'Every “where is it?” went to a person.',
    problemIntro: 'Drivers and customers asked the same few questions all night. The answers were already in the tracking system — nobody had time to look them up.',
    points: [
      ['7 in 10', 'messages were routine status questions', 'ETA, slot times, paperwork.'],
      ['24 min', 'median wait for a reply at night', 'Drivers waited at gates with engines running.'],
      ['3', 'systems to check for one answer', 'Tracking, bookings and email.'],
    ],
    builtTitle: 'One agent between drivers, customers and the tracking system.',
    columns: [
      ['Channels', ['Driver WhatsApp', 'Customer email', 'Website chat']],
      ['AI agent', ['Reads live tracking', 'Answers ETA and slot questions', 'Tags and logs every ticket']],
      ['Systems', ['Tracking platform API', 'Booking system', 'Helpdesk']],
      ['Dispatch team', ['Exceptions with full context', 'Morning summary', 'Weekly quality review']],
    ],
    rule: 'Human handoff: breakdowns, accidents, damaged goods or an angry customer go straight to the duty dispatcher.',
    steps: [
      ['Week 1', 'Ticket audit', 'Tagged 2,000 past messages to find the questions worth automating.'],
      ['Week 2', 'Build + connect', 'Tracking API, helpdesk and WhatsApp wired to the agent.'],
      ['Week 3', 'Pilot on night shift', 'Live on one depot, every answer reviewed.'],
      ['Weeks 4–8', 'Roll-out', 'All depots live, dashboard handed over.'],
    ],
    changes: [
      ['Drivers first, customers second', 'Driver questions were simpler and higher volume, so they went live first.'],
      ['No free-text promises', 'The agent never promises a delivery time the tracking data cannot back up.'],
      ['Shorter replies', 'Drivers read on the move — replies were cut to two lines.'],
    ],
    quote: '“The agent handles 7 in 10 dispatch questions. Our team finally works on the hard ones — and nobody on the night shift misses a driver’s message.”',
    author: 'Lena T. — Operations director, Kestrel Logistics',
    initials: 'LT',
    groups: [
      ['Channel', ['WhatsApp Business API', 'Email', 'Website chat']],
      ['AI', ['LLM with tool calls to tracking', 'Guardrails + human review']],
      ['Systems', ['Tracking platform API', 'Helpdesk', 'Booking system']],
      ['Run', ['UK-hosted cloud', 'Monitoring + weekly quality report']],
    ],
    roles: [
      ['Delivery lead', 'Scope, weekly demo, sign-off', '3 wks + retainer'],
      ['AI engineer', 'Agent, tools, guardrails', '3 wks'],
      ['QA + conversation review', 'Tested 1,000 past tickets', '2 wks'],
    ],
    ctaTitle: 'Is your team answering the same questions all night?',
  },
  {
    slug: 'helix-health',
    industryLabel: 'Healthcare',
    engineTag: 'Automate — AI',
    engagementTag: 'Fixed project',
    headline: 'Helix Health: clinic bookings moved from phone queues to WhatsApp.',
    intro: 'A 6-clinic group in India lost patients to busy phone lines. We installed a WhatsApp booking assistant on their live diary — bookings doubled and no-shows fell by a third.',
    caption: 'Helix Health reception. Patients now book, reschedule and get reminders on WhatsApp.',
    size: '6 clinics, 40 doctors',
    engagement: '4-week fixed project',
    team: '3 people · 1 lead, 1 engineer, QA',
    liveSince: 'March 2026',
    question: 'How did Helix Health double online bookings?',
    answer: 'Helix Health, a 6-clinic group in India, moved bookings from phone queues to a WhatsApp assistant connected to its clinic software. Patients book, reschedule and get reminders in English or Hindi. Online bookings rose 2.1× and no-shows fell 35% in the first 90 days.',
    metrics: [
      { value: '2.1×', label: 'Online bookings', before: '310 a month', window: 'First 90 days after launch', source: 'Clinic booking system' },
      { value: '−35%', label: 'No-shows', before: '19% of appointments', window: '90 days before vs after', source: 'Clinic booking system' },
      { value: '−60%', label: 'Calls to reception', before: '~900 a week', window: '90 days before vs after', source: 'Phone system logs' },
      { value: '4 wks', label: 'Kick-off to live', before: 'Plan said 4 weeks', window: '3 Feb → 3 Mar 2026', source: 'Signed go-live note' },
    ],
    didNotMove: 'Clinic hours. Doctors work the same schedule — the chairs are simply fuller.',
    problemTitle: 'The phone rang. Nobody could pick up.',
    problemIntro: 'Patients wanted to book in the evening, in Hindi or English. Reception answered between 10 and 6.',
    points: [
      ['1 in 3', 'calls missed at peak hours', 'Each one a patient who booked elsewhere.'],
      ['19%', 'of appointments were no-shows', 'Empty chairs the clinic still paid for.'],
      ['~2 hrs', 'a day on reminders and reschedules', 'Time taken from patients in the room.'],
    ],
    builtTitle: 'One assistant, wired to the real diary.',
    columns: [
      ['Channels', ['WhatsApp', 'Website chat']],
      ['Booking assistant', ['Shows live slots', 'Books and reschedules', 'English & Hindi']],
      ['Clinic software', ['Appointments written back', 'No double-booking']],
      ['Reception', ['Medical questions handed over', 'No-show risk flagged', 'Daily summary']],
    ],
    rule: 'Human handoff: symptoms, results or medicines go to a named person at the clinic. The assistant never gives medical advice.',
    steps: [
      ['Week 1', 'Set-up', 'Number verified, clinic software connected, treatments agreed.'],
      ['Week 2', 'Build', 'Booking flow and reminder messages approved by doctors.'],
      ['Week 3', 'Pilot', 'Live on one clinic; every chat reviewed.'],
      ['Week 4', 'Launch', 'All six clinics live, reception trained.'],
    ],
    changes: [
      ['Hindi first on reminders', 'Reminder replies were higher in Hindi, so it became the default where patients chose it.'],
      ['Deposit dropped', 'Deposits on chat cut bookings in the pilot. They became optional.'],
      ['Earlier reminder', 'A 24-hour reminder worked better than the planned 48-hour one.'],
    ],
    quote: '“Patients book on WhatsApp now. The front desk stopped drowning in calls — and Monday mornings are quiet for the first time.”',
    author: 'Dr. Rahul K. — Founder, Helix Health',
    initials: 'RK',
    groups: [
      ['Channel', ['WhatsApp Business API', 'Website chat']],
      ['AI', ['LLM with booking tools', 'Medical-question guardrail']],
      ['Systems', ['Clinic software API', 'Google Sheets reports']],
      ['Run', ['India-hosted cloud', 'Monitoring + monthly review']],
    ],
    roles: [
      ['Delivery lead', 'Scope, clinic sign-offs', '4 wks'],
      ['Integration engineer', 'Clinic software, WhatsApp', '4 wks'],
      ['QA + conversation review', 'Tested 400 booking chats', '2 wks'],
    ],
    ctaTitle: 'Missing calls at the front desk?',
  },
  {
    slug: 'meridian-capital',
    industryLabel: 'Finance',
    engineTag: 'Build — Software',
    engagementTag: 'Fixed project',
    headline: 'Meridian Capital: client onboarding cut from 9 days to 2.',
    intro: 'A UK wealth manager re-keyed every new client by hand across three systems. We built one onboarding portal with document checks and a single data flow — no re-keying.',
    caption: 'Meridian’s onboarding now runs in one portal, from first form to signed agreement.',
    size: '85 staff, 2 offices',
    engagement: '10-week fixed project',
    team: '5 people · 1 lead, 3 engineers, QA',
    liveSince: 'September 2025',
    question: 'How did Meridian Capital onboard clients in 2 days?',
    answer: 'Meridian Capital, a UK wealth manager, replaced paper forms and manual re-keying with one onboarding portal. Clients upload documents once; checks run automatically and data flows to the CRM and portfolio system. Onboarding fell from 9 days to 2, with no manual re-keying.',
    metrics: [
      { value: '2 days', label: 'To onboard a client', before: '9 days median', window: '120 clients · Q4 2025', source: 'CRM stage timestamps' },
      { value: '0', label: 'Manual re-keying', before: '3 systems by hand', window: 'Since launch', source: 'Process audit' },
      { value: '−70%', label: 'Documents chased', before: '4 chasers per client', window: 'Q3 vs Q4 2025', source: 'Email logs' },
      { value: '10 wks', label: 'Kick-off to live', before: 'Plan said 12 weeks', window: 'Jul → Sep 2025', source: 'Signed go-live note' },
    ],
    didNotMove: 'Compliance checks. Every check still runs — they just run automatically and leave an audit trail.',
    problemTitle: 'Nine days of forms, emails and copying.',
    problemIntro: 'New clients waited while staff copied the same details into three systems and chased missing documents by email.',
    points: [
      ['9 days', 'median to onboard a new client', 'Some clients signed elsewhere first.'],
      ['3', 'systems keyed by hand', 'Every copy a chance for an error.'],
      ['4', 'chaser emails per client on average', 'For documents that were already sent once.'],
    ],
    builtTitle: 'One portal, one data flow, every check logged.',
    columns: [
      ['Client', ['Secure portal', 'Upload once', 'E-signature']],
      ['Checks', ['ID and address checks', 'Missing-document alerts', 'Risk questionnaire']],
      ['Systems', ['CRM', 'Portfolio system', 'Document store']],
      ['Team', ['One review screen', 'Full audit trail', 'Weekly report']],
    ],
    rule: 'Human decision: the portal checks and routes; a named adviser approves every new client.',
    steps: [
      ['Weeks 1–2', 'Process mapping', 'Every step, form and system mapped with the advisers.'],
      ['Weeks 3–7', 'Build', 'Portal, checks and integrations in two-week sprints.'],
      ['Weeks 8–9', 'Pilot', 'Ten new clients onboarded with the old process as backup.'],
      ['Week 10', 'Launch', 'All new clients on the portal, team trained.'],
    ],
    changes: [
      ['No client app', 'A mobile app was in the brief. A responsive portal did the job for a third of the cost.'],
      ['Fewer questions', 'The risk questionnaire was cut from 40 questions to 18.'],
      ['Advisers approve, not ops', 'Approval moved to the adviser who owns the relationship.'],
    ],
    quote: '“They told us what not to build. That alone saved us a quarter.”',
    author: 'James O. — COO, Meridian Capital',
    initials: 'JO',
    groups: [
      ['Front end', ['Next.js portal', 'E-signature']],
      ['Checks', ['ID verification API', 'Rules engine']],
      ['Systems', ['CRM', 'Portfolio system API', 'Document store']],
      ['Run', ['UK-hosted cloud', 'Audit logging']],
    ],
    roles: [
      ['Delivery lead', 'Scope, weekly demo, sign-off', '10 wks'],
      ['Full-stack engineers ×2', 'Portal and checks', '8 wks'],
      ['Integration engineer', 'CRM and portfolio system', '6 wks'],
      ['QA', 'Test cases and pilot support', '4 wks'],
    ],
    ctaTitle: 'Is onboarding slowing you down?',
  },
  {
    slug: 'lumora-skincare',
    industryLabel: 'Retail & D2C',
    engineTag: 'Grow — Marketing',
    engagementTag: 'Monthly retainer',
    headline: 'Lumora Skincare: search and ads rebuilt around what buyers actually ask.',
    intro: 'A UAE skincare brand was paying for clicks that never bought. We rebuilt their search, content and ad structure around real buyer questions — return on ad spend tripled.',
    caption: 'Lumora’s best-sellers. Product pages now answer the questions buyers type into search and AI assistants.',
    size: '22 staff, online only',
    engagement: 'Monthly retainer',
    team: '3 people · strategist, SEO, ads',
    liveSince: 'January 2026',
    question: 'How did Lumora Skincare triple its return on ad spend?',
    answer: 'Lumora, a UAE skincare brand, rebuilt its product pages, content and ad campaigns around the questions buyers actually ask. Wasted ad spend was cut and organic search grew. Return on ad spend reached 3.2× and organic sessions rose 58% in one quarter.',
    metrics: [
      { value: '3.2×', label: 'Return on ad spend', before: '1.4×', window: 'Q4 2025 vs Q1 2026', source: 'Shopify + Meta Ads' },
      { value: '+58%', label: 'Organic sessions', before: '21,000 a month', window: 'Q4 2025 vs Q1 2026', source: 'GA4' },
      { value: '−38%', label: 'Cost per purchase', before: 'AED 96', window: 'Q4 2025 vs Q1 2026', source: 'Meta Ads' },
      { value: '2×', label: 'Orders from returning buyers', before: '18% of orders', window: 'Q4 2025 vs Q1 2026', source: 'Shopify' },
    ],
    didNotMove: 'Ad budget. Lumora spent the same — it simply stopped paying for the wrong clicks.',
    problemTitle: 'Paying for clicks that never bought.',
    problemIntro: 'Ads chased broad keywords, product pages said little, and buyers left to compare elsewhere.',
    points: [
      ['1.4×', 'return on ad spend', 'Barely above break-even.'],
      ['60%', 'of ad spend on broad keywords', 'Clicks from people not ready to buy.'],
      ['0', 'pages answering ingredient questions', 'Buyers asked AI assistants instead.'],
    ],
    builtTitle: 'Search, content and ads that answer the same questions.',
    columns: [
      ['Research', ['Search terms', 'Reviews and DMs', 'AI-assistant answers']],
      ['Content', ['Product-page rewrite', 'Ingredient guides', 'FAQ schema']],
      ['Ads', ['Campaigns by question', 'New creative per question', 'Negative keywords']],
      ['Measure', ['GA4 + Shopify', 'Weekly report', 'Monthly review']],
    ],
    rule: 'Rule: every page and ad answers one real buyer question — or it does not ship.',
    steps: [
      ['Month 1', 'Audit + research', 'Ad accounts, search data and 3,000 reviews analysed.'],
      ['Month 2', 'Rebuild', 'Product pages, guides and campaigns relaunched.'],
      ['Month 3', 'Optimise', 'Weekly tests on creative and bids.'],
      ['Ongoing', 'Retainer', 'Monthly content and campaign cycle.'],
    ],
    changes: [
      ['Fewer campaigns', 'Twelve campaigns became four, each built around a question.'],
      ['Reviews on the page', 'Real review quotes beat studio claims in every test.'],
      ['Arabic content later', 'English pages first; Arabic followed once the structure worked.'],
    ],
    quote: '“For the first time our ads and our website say the same thing — and buyers notice.”',
    author: 'Marketing lead, Lumora Skincare',
    initials: 'LS',
    groups: [
      ['Store', ['Shopify']],
      ['Ads', ['Meta Ads', 'Google Ads']],
      ['Search', ['Search Console', 'Schema markup']],
      ['Measure', ['GA4', 'Looker Studio']],
    ],
    roles: [
      ['Growth strategist', 'Plan, reporting, monthly review', 'Retainer'],
      ['SEO + content lead', 'Pages, guides, schema', 'Retainer'],
      ['Paid media specialist', 'Campaigns and creative tests', 'Retainer'],
    ],
    ctaTitle: 'Paying for clicks that never buy?',
  },
  {
    slug: 'brightside-academy',
    industryLabel: 'Education',
    engineTag: 'Scale — Cloud',
    engagementTag: 'Migration → managed cloud',
    headline: 'Brightside Academy: exam-day traffic handled after a move to the cloud.',
    intro: 'An Indian test-prep platform went down every exam season. We moved it to an auto-scaling cloud set-up and load-tested it — exam week now runs at 99.98% uptime, for less.',
    caption: 'Brightside students sit mock exams online. Exam week used to be the week the site went down.',
    size: '120,000 students',
    engagement: '8-week migration, then managed cloud',
    team: '4 people · lead, 2 cloud engineers, QA',
    liveSince: 'November 2025',
    question: 'How did Brightside Academy stop exam-day outages?',
    answer: 'Brightside Academy, an Indian test-prep platform with 120,000 students, moved from a single server to an auto-scaling cloud set-up with load testing and monitoring. Exam week now runs at 99.98% uptime, and hosting costs fell 41%.',
    metrics: [
      { value: '99.98%', label: 'Uptime in exam week', before: '96.1%', window: 'Exam weeks 2025 vs 2026', source: 'Uptime monitor' },
      { value: '−41%', label: 'Hosting cost', before: '₹4.1 lakh a month', window: '3 months before vs after', source: 'Cloud invoices' },
      { value: '5×', label: 'Peak traffic handled', before: '8,000 concurrent users', window: 'Load test, Oct 2025', source: 'Load-test report' },
      { value: '8 wks', label: 'Kick-off to cut-over', before: 'Plan said 8 weeks', window: 'Sep → Nov 2025', source: 'Signed cut-over note' },
    ],
    didNotMove: 'The app itself. Students saw no change — except that it stopped going down.',
    problemTitle: 'Exam day was outage day.',
    problemIntro: 'Traffic jumped twenty-fold in exam week. One large server could not keep up — and cost a lot the rest of the year.',
    points: [
      ['3', 'outages in the last exam season', 'Each one during a live mock exam.'],
      ['20×', 'traffic jump in exam week', 'Planned for, but never tested.'],
      ['70%', 'of server capacity idle most months', 'Paid for all year round.'],
    ],
    builtTitle: 'A platform that grows for exam week and shrinks after.',
    columns: [
      ['Traffic', ['CDN for static content', 'Load balancer']],
      ['App', ['Containers that auto-scale', 'Queue for exam submissions']],
      ['Data', ['Managed database', 'Read replicas', 'Backups tested monthly']],
      ['Run', ['Monitoring + alerts', 'Load test before each season', 'On-call during exams']],
    ],
    rule: 'Rule: no exam season starts without a passed load test at 2× last year’s peak.',
    steps: [
      ['Weeks 1–2', 'Audit', 'Traffic, costs and failure points mapped.'],
      ['Weeks 3–6', 'Build', 'Cloud set-up, pipelines and monitoring.'],
      ['Week 7', 'Load test', 'Tested at 5× the previous peak.'],
      ['Week 8', 'Cut-over', 'Moved overnight with a rollback plan ready.'],
    ],
    changes: [
      ['Queue for submissions', 'Exam submissions now queue instead of failing under load.'],
      ['Smaller servers, more of them', 'Many small instances proved cheaper and safer than one large one.'],
      ['Night-time cut-over', 'Moved to a 2 am window after the first rehearsal.'],
    ],
    quote: '“Exam week used to be the week we all dreaded. This year nobody noticed it.”',
    author: 'CTO, Brightside Academy',
    initials: 'BA',
    groups: [
      ['Cloud', ['AWS', 'Containers + auto-scaling']],
      ['Data', ['Managed PostgreSQL', 'Read replicas']],
      ['Delivery', ['CI/CD pipelines', 'Infrastructure as code']],
      ['Run', ['Monitoring + alerts', 'Managed cloud support']],
    ],
    roles: [
      ['Delivery lead', 'Scope, plan, cut-over', '8 wks'],
      ['Cloud engineers ×2', 'Set-up, pipelines, monitoring', '8 wks'],
      ['QA', 'Load and regression tests', '3 wks'],
    ],
    ctaTitle: 'Dreading your next traffic peak?',
  },
  {
    slug: 'saas-billing-platform',
    industryLabel: 'SaaS',
    engineTag: 'Build — Software',
    engagementTag: 'Dedicated team',
    headline: 'Billing platform rebuilt without a day of downtime.',
    intro: 'A UK SaaS company (under NDA) needed to replace a fragile billing system while customers kept paying. Our dedicated pod rebuilt it alongside the old one and switched over with zero downtime.',
    caption: 'The client’s finance dashboard. Releases that used to take a month now ship weekly.',
    size: '140 staff, 9,000 customers',
    engagement: 'Dedicated pod, 7 months',
    team: '5 people · lead, 3 engineers, QA',
    liveSince: 'June 2026',
    question: 'How was the billing platform rebuilt with no downtime?',
    answer: 'A UK SaaS company replaced its legacy billing system using a dedicated five-person pod. The new platform ran in parallel with the old one, invoices were compared line by line, and traffic was switched gradually. The cut-over caused zero hours of downtime, and releases became 4× faster.',
    metrics: [
      { value: '0 hrs', label: 'Downtime at cut-over', before: 'Plan allowed 4 hours', window: 'Cut-over weekend, Jun 2026', source: 'Status page' },
      { value: '4×', label: 'Faster releases', before: 'Monthly', window: '6 months before vs after', source: 'Deploy logs' },
      { value: '100%', label: 'Invoices matched in parallel run', before: '—', window: '2 billing cycles', source: 'Reconciliation report' },
      { value: '−80%', label: 'Billing support tickets', before: '~120 a month', window: '3 months before vs after', source: 'Helpdesk' },
    ],
    didNotMove: 'Prices and invoices. Customers got exactly the same invoices — the change was invisible to them.',
    problemTitle: 'Billing nobody dared to touch.',
    problemIntro: 'The billing code was ten years old. Every release risked wrong invoices, so releases happened once a month at most.',
    points: [
      ['1', 'release a month', 'Every change was a risk.'],
      ['~120', 'billing tickets a month', 'Mostly edge cases in old code.'],
      ['0', 'automated tests', 'Changes were checked by hand.'],
    ],
    builtTitle: 'New platform beside the old one, switched over gradually.',
    columns: [
      ['Old system', ['Kept running', 'Source of truth until cut-over']],
      ['New platform', ['Modern billing service', 'Automated tests', 'Weekly releases']],
      ['Parallel run', ['Both systems invoice', 'Line-by-line comparison']],
      ['Cut-over', ['Traffic moved in steps', 'Instant rollback']],
    ],
    rule: 'Rule: no customer moved until two full billing cycles matched to the penny.',
    steps: [
      ['Months 1–2', 'Discovery + pod set-up', 'Code audit, billing rules documented, team joined standups.'],
      ['Months 3–5', 'Build', 'New billing service with full test coverage.'],
      ['Month 6', 'Parallel run', 'Both systems invoiced; every difference fixed.'],
      ['Month 7', 'Cut-over', 'Traffic switched in steps over one weekend.'],
    ],
    changes: [
      ['Strangler, not big bang', 'We replaced the system piece by piece instead of all at once.'],
      ['Finance in the loop', 'The finance team signed off each reconciliation report.'],
      ['Longer parallel run', 'One billing cycle became two after a tax edge case.'],
    ],
    quote: '“We shipped more billing changes in the last quarter than in the two years before it.”',
    author: 'CTO (name withheld under NDA)',
    initials: 'NDA',
    groups: [
      ['Platform', ['TypeScript services', 'PostgreSQL']],
      ['Quality', ['Automated tests', 'Reconciliation reports']],
      ['Delivery', ['CI/CD pipelines', 'Feature flags']],
      ['Run', ['Cloud hosting', 'Monitoring + alerts']],
    ],
    roles: [
      ['Tech lead', 'Architecture, client standups', '7 months'],
      ['Backend engineers ×2', 'Billing service, migrations', '7 months'],
      ['Full-stack engineer', 'Admin and finance screens', '5 months'],
      ['QA engineer', 'Tests and reconciliation', '6 months'],
    ],
    ctaTitle: 'Afraid to touch a critical system?',
  },
]

function draftCase(p: Pack, c: CaseStudy): CaseDetail {
  return {
    slug: p.slug,
    industryLabel: p.industryLabel,
    engineTag: p.engineTag,
    engagementTag: p.engagementTag,
    title: p.headline,
    intro: p.intro,
    caption: p.caption,
    facts: [
      { label: 'Client', value: `${c.client ?? 'Under NDA'} · ${c.country}` },
      { label: 'Size', value: p.size },
      { label: 'Engagement', value: p.engagement },
      { label: 'Team', value: p.team },
      { label: 'Live since', value: p.liveSince },
    ],
    shortAnswer: {
      question: p.question,
      answer: p.answer,
      facts: p.metrics.slice(0, 3).map((m) => ({ label: m.label, value: m.value })),
    },
    results: { metrics: p.metrics, didNotMove: p.didNotMove },
    problem: { title: p.problemTitle, intro: p.problemIntro, points: p.points.map(([value, title, text]) => ({ value, title, text })) },
    built: { title: p.builtTitle, columns: p.columns.map(([label, items]) => ({ label, items })), rule: p.rule },
    timeline: {
      title: 'How it went.',
      steps: p.steps.map(([when, title, text]) => ({ when, title, text })),
      changes: p.changes.map(([title, text]) => ({ title, text })),
    },
    quote: { text: p.quote, author: p.author, initials: p.initials, note: 'Quote approved by the client' },
    stack: { groups: p.groups.map(([label, items]) => ({ label, items })), team: p.roles.map(([role, text, time]) => ({ role, text, time })) },
    cta: { title: p.ctaTitle, intro: 'In 15 minutes we will tell you whether a system like this fits your team — and what it would take.' },
  }
}

export const caseDetails: CaseDetail[] = [
  northpeak,
  ...packs.map((p) => draftCase(p, cases.find((c) => c.slug === p.slug)!)),
]

export const caseDetailBySlug = (slug: string) => caseDetails.find((c) => c.slug === slug)
