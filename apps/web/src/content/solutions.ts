/**
 * Solution detail copy — Figma template "Solution detail — Desktop 1440 (TEMPLATE /solutions/[slug] — Clinic booking
 * assistant)" (70:9298). One page per "Popular solutions" item in the Industries mega menu (5).
 * Clinic booking assistant copy is from Figma; the other four are DUMMY drafts (docs/generated/dummy-data-register.md).
 * DUMMY in the Figma copy too: problem numbers (cite a source before launch), Helix Health result + Dr. Rahul K. quote.
 * LEGAL REVIEW: the data & consent points. No public price (brand rule).
 * LAUNCH CHECK: the demo WhatsApp number and QR are placeholders — engineering must enforce the 24-hour deletion.
 */
import type { IndustrySlug } from './industries'
import type { Img } from './service-details'

export type SolutionSlug =
  | 'real-estate-lead-bot'
  | 'clinic-booking-assistant'
  | 'order-tracking-assistant'
  | 'b2b-export-lead-engine'
  | 'claims-automation-agent'

export const solutionHref = (slug: SolutionSlug) => `/solutions/${slug}`

/** Placeholder demo number (Figma "+91 00000 00000 · demo"). */
export const demoNumber = { display: '+91 00000 00000', href: 'https://wa.me/910000000000?text=Hi' }
export const demoCta = { label: 'Try the demo on WhatsApp', href: '#demo' }
export const callCta = { label: 'Book a 15-min call', href: '/contact#book' }

export type Solution = {
  slug: SolutionSlug
  name: string
  industry: IndustrySlug
  /** Breadcrumb + tag label for the industry. */
  industryLabel: string
  engineTag: string
  hero: { title: string; intro: string; facts: { label: string; value: string }[]; image: Img }
  shortAnswer: { question: string; answer: string; facts: { label: string; value: string }[] }
  problem: { title: string; intro: string; points: { value: string; title: string; text: string }[] }
  flow: { title: string; intro: string; steps: string[]; customerLabel: string; businessLabel: string; customer: string[]; business: string[] }
  demo: { title: string; text: string; image: Img }
  scope: { intro: string; included: string[]; addOns: string[]; notIncluded: string[] }
  worksWith: { groups: { name: string; items: string[] }[] }
  plan: { title: string; weeks: { title: string; text: string; fromYou: string; signOff: string }[] }
  /** Real case result + quote. Left out until a real, approved case exists (the section is hidden). */
  result?: {
    eyebrow: string
    metrics: { value: string; label: string }[]
    note: string
    quote: string
    author: string
    initials: string
    link: { label: string; href: string }
  }
  data: { eyebrow: string; title: string; points: { title: string; text: string }[] }
  related: { kind: string; title: string; href: string }[]
  fit: { good: string[]; notFit: string[] }
  faq: { title: string; items: { q: string; a: string }[] }
  cta: { title: string; intro: string }
}

export const solutionMeta = { updated: { iso: '2026-11-30', label: '30 Nov 2026' }, reviewer: 'Arjun Mehta, Co-founder' }

const img = (src: string, alt: string, width = 1800, height = 1200): Img => ({ src, alt, width, height })

const clinic: Solution = {
  slug: 'clinic-booking-assistant',
  name: 'Clinic booking assistant',
  industry: 'healthcare-clinics',
  industryLabel: 'Healthcare',
  engineTag: 'Automate — AI',
  hero: {
    title: 'Patients book on WhatsApp. Your front desk gets its day back.',
    intro:
      'A ready-made booking assistant for clinics: it shows live slots, books into your calendar, sends reminders and handles reschedules — in English, Hindi or Arabic.',
    facts: [
      { label: 'Live in', value: '4 weeks' },
      { label: 'Scope', value: 'Fixed scope, fixed price' },
      { label: 'Works with', value: 'Your calendar or clinic software' },
    ],
    image: img('/images/solutions/clinic-booking-hero.jpg', 'Doctor in a white coat with a stethoscope reading a tablet', 1200, 1800),
  },
  shortAnswer: {
    question: 'What is a WhatsApp booking assistant for clinics?',
    answer:
      'It is a ready-made AI assistant that lets patients book, reschedule and get reminders on WhatsApp, 24/7. It reads live slots from your calendar or clinic software, writes the booking back and hands anything medical to your staff. Most clinics go live in 4 weeks on a fixed scope.',
    facts: [
      { label: 'Live in', value: '4 weeks · fixed scope' },
      { label: 'Languages', value: 'English · Hindi · Arabic' },
      { label: 'Result', value: '2.1× bookings · −35% no-shows' },
    ],
  },
  problem: {
    title: 'The phone rings. Nobody can pick up.',
    intro: 'Patients want to book in the evening, on their phone, in their language. Most clinics only answer between 10 and 6.',
    points: [
      { value: '1 in 3', title: 'calls missed at peak hours', text: 'Every missed call is a patient who books elsewhere.' },
      { value: '1 in 5', title: 'appointments end as no-shows', text: 'An empty chair you still pay for.' },
      { value: '~2 hrs', title: 'a day on reschedules and reminders', text: 'Time your front desk could spend on patients in the room.' },
    ],
  },
  flow: {
    title: 'Two sides of one booking.',
    intro: 'What the patient sees on their phone, and what lands at your clinic — at every step.',
    steps: ['Message', 'Choose a slot', 'Book', 'Remind', 'Follow up'],
    customerLabel: 'Patient sees',
    businessLabel: 'Clinic gets',
    customer: [
      '“Hi, can I see a dentist on Saturday?”',
      'Sees 3 open slots from your live calendar',
      'Confirms in one tap; gets a map pin and prep notes',
      'Reminders 24 h and 2 h before, one-tap reschedule',
      'Report, review request, next visit suggested',
    ],
    business: [
      'New enquiry appears in your inbox, tagged by treatment',
      'No double-booking — slots come from the real diary',
      'Appointment written into your calendar or clinic software',
      'Likely no-shows flagged so you can fill the chair',
      'Repeat-visit rate and reviews tracked in one dashboard',
    ],
  },
  demo: {
    title: 'Book an appointment at our demo clinic.',
    text: 'Scan the code or message “Hi” to the demo number. It is the exact assistant we install — just with a pretend clinic. Nothing you type is kept after 24 hours.',
    image: img('/images/solutions/clinic-booking-try.jpg', 'Smartphone lying on a wooden table with a chat assistant open'),
  },
  scope: {
    intro: 'One price, agreed after a 15-minute call. Here is exactly what it covers — and what it does not.',
    included: [
      'Verified WhatsApp Business number',
      'Booking flow in up to 3 languages',
      'Live calendar or clinic-software sync',
      'Reminders 24 h and 2 h before',
      'One-tap reschedule and cancel',
      'Human handoff to your front desk',
      'Dashboard: bookings, no-shows, reviews',
      'Staff training and a 30-day tune-up',
    ],
    addOns: ['Payments and deposits on chat', 'Lab and report delivery', 'Review and re-visit campaigns', 'Voice line for patients who call', 'Multi-branch routing'],
    notIncluded: ['Medical advice — the assistant never gives it', 'Insurance claims processing', 'Replacing your clinic software'],
  },
  worksWith: {
    groups: [
      { name: 'Channels', items: ['WhatsApp Business API', 'Website chat', 'Instagram DMs'] },
      { name: 'Calendar & clinic software', items: ['Google Calendar', 'Outlook', 'Clinic software via API'] },
      { name: 'Payments', items: ['Razorpay', 'Stripe', 'Payment links'] },
      { name: 'CRM', items: ['HubSpot', 'Zoho CRM', 'Google Sheets'] },
    ],
  },
  plan: {
    title: 'Live in 4 weeks',
    weeks: [
      {
        title: 'Set-up',
        text: 'WhatsApp number verified, calendar connected, treatments and timings agreed.',
        fromYou: 'treatment list, clinic hours, one point of contact',
        signOff: 'treatments, timings and messages',
      },
      { title: 'Build', text: 'Booking flow, languages and reminder messages written and approved.', fromYou: '30 minutes to review the messages', signOff: 'every patient-facing message' },
      { title: 'Pilot', text: 'Live on one branch or doctor; we watch every conversation.', fromYou: 'front-desk feedback', signOff: 'pilot results before full launch' },
      { title: 'Launch', text: 'All doctors live, staff trained, dashboard handed over.', fromYou: 'a go-live date', signOff: 'the go-live date' },
    ],
  },
  result: {
    eyebrow: 'In a real clinic group',
    metrics: [
      { value: '2.1×', label: 'online bookings' },
      { value: '−35%', label: 'no-shows' },
      { value: '4 wks', label: 'to go live' },
    ],
    note: 'Helix Health · 6 clinics · India · first 90 days after launch, source: clinic booking system.',
    quote: '“Patients book on WhatsApp now. The front desk stopped drowning in calls — and Monday mornings are quiet for the first time.”',
    author: 'Dr. Rahul K. — Founder, Helix Health',
    initials: 'RK',
    link: { label: 'Read the Helix story', href: '/work/helix-health' },
  },
  data: {
    eyebrow: 'Patient data & consent',
    title: 'Built for health data from day one.',
    points: [
      { title: 'Opt-in first', text: 'Patients agree before the first message; every consent is logged with time and wording.' },
      { title: 'No medical advice', text: 'Symptoms, results or medicines go straight to a named person at your clinic.' },
      { title: 'Data stays in-region', text: 'Hosted in your market, encrypted, deleted on request or after your retention period.' },
      { title: 'Your local rules', text: 'Designed for DPDP (India), UAE health-data law and UK GDPR — checked with your adviser.' },
    ],
  },
  related: [
    { kind: 'Industry', title: 'Healthcare & clinics', href: '/industries/healthcare-clinics' },
    { kind: 'Service', title: 'WhatsApp AI chatbot', href: '/services/automate/whatsapp-ai-chatbot' },
    { kind: 'Case study', title: 'Helix Health: bookings moved to WhatsApp', href: '/work/helix-health' },
    { kind: 'Insight', title: 'What a WhatsApp AI agent costs for a year', href: '/insights/whatsapp-ai-agent-cost-per-year' },
  ],
  fit: {
    good: ['You run 1+ clinics with 30+ bookings a day', 'Your front desk misses calls at peak hours', 'You use a calendar or clinic software we can connect to'],
    notFit: [
      'Fewer than 10 bookings a day → a WhatsApp link to your calendar is enough',
      'You need symptom triage → that needs a clinician-led product, not this assistant',
      'You can’t use WhatsApp Business → the website-chat version of the same assistant',
    ],
  },
  /** Answer 1 from Figma; 2–4 DUMMY drafts. */
  faq: {
    title: 'Clinics usually ask.',
    items: [
      { q: 'Do patients need to download anything?', a: 'No. It runs on WhatsApp, which they already use. Your website chat can use the same assistant.' },
      {
        q: 'What if a patient asks a medical question?',
        a: 'The assistant never gives medical advice. Anything about symptoms, results or medicines goes straight to a named person at your clinic, with the conversation attached.',
      },
      {
        q: 'Can it work with my clinic software?',
        a: 'Usually, yes. We connect to Google Calendar, Outlook or your clinic software through its API. If there is no API, we agree a workaround on the first call.',
      },
      {
        q: 'What does it cost?',
        a: 'A one-time set-up fee for the fixed scope plus a monthly fee for hosting, WhatsApp messages and support. We give you the exact figure after a 15-minute call, in writing.',
      },
    ],
  },
  cta: {
    title: 'Fill the chairs. Free the front desk.',
    intro: 'Try the demo yourself, then book 15 minutes — we will tell you what it would take for your clinic.',
  },
}

/**
 * Draft pack for the four solutions without Figma copy. Copy rules (8 Dec 2026 clean-up): no invented statistics,
 * results, client names or quotes. Problem "values" are short words, not numbers we can't source.
 */
type Pack = Pick<Solution, 'slug' | 'name' | 'industry' | 'industryLabel' | 'engineTag'> & {
  title: string
  intro: string
  question: string
  answer: string
  liveIn: string
  worksWith: string
  /** Short-answer fact "First step": the smallest way to start (no results). */
  firstStep: string
  problemTitle: string
  problemIntro: string
  points: [string, string, string][]
  flowTitle: string
  customerLabel: string
  businessLabel: string
  steps: string[]
  customer: string[]
  business: string[]
  demoTitle: string
  included: string[]
  addOns: string[]
  notIncluded: string[]
  groups: [string, string[]][]
  weeks: [string, string, string, string][]
  dataTitle: string
  dataPoints: [string, string][]
  related: Solution['related']
  good: string[]
  notFit: string[]
  ctaTitle: string
  image: Img
  /** Four questions teams ask about this solution, specific to it, 1–3 sentence answers. */
  faq: [string, string][]
}

const packs: Pack[] = [
  {
    slug: 'real-estate-lead-bot',
    name: 'Real estate lead bot',
    industry: 'real-estate',
    industryLabel: 'Real estate',
    engineTag: 'Automate — AI',
    title: 'Every portal lead answered in seconds. Every viewing booked.',
    intro: 'A ready-made WhatsApp lead bot for brokerages: it replies to portal and ad leads, asks budget, area and timeline, and books viewings into your agents’ calendars.',
    question: 'What is a real estate lead bot?',
    answer:
      'It is a ready-made AI assistant that replies to every portal, ad and WhatsApp lead within seconds, qualifies the buyer and books the viewing into the right agent’s calendar with reminders. Most brokerages go live in about 6 weeks on a fixed scope.',
    liveIn: '6 weeks',
    worksWith: 'Property portals and your CRM',
    firstStep: 'Pilot on one project or team',
    problemTitle: 'The lead comes in. Nobody replies for hours.',
    problemIntro: 'Buyers often enquire on several portals at once. The agency that answers first has the best chance of the viewing.',
    points: [
      ['Hours', 'before many portal leads get a first reply', 'By then the buyer may already be talking to another agency.'],
      ['Every portal', 'sends leads in its own format', 'Leads get lost between inboxes and spreadsheets.'],
      ['After hours', 'is when many buyers enquire', 'Evening and weekend leads wait until the next working day.'],
    ],
    flowTitle: 'Two sides of one viewing.',
    customerLabel: 'Buyer sees',
    businessLabel: 'Agency gets',
    steps: ['Enquire', 'Qualify', 'Book', 'Remind', 'Follow up'],
    customer: [
      'Instant reply on WhatsApp to their portal enquiry',
      'Answers on price, area and availability from live listings',
      'Picks a viewing slot and gets a map pin',
      'Reminders 24 h and 2 h before, one-tap reschedule',
      'Similar listings and a feedback request after the visit',
    ],
    business: [
      'Lead lands in your CRM, tagged by source and project',
      'Budget, area and timeline captured and scored',
      'Viewing written into the right agent’s calendar',
      'No-show risk flagged before the visit',
      'Viewing-to-offer rate tracked in one dashboard',
    ],
    demoTitle: 'Enquire about a listing at our demo agency.',
    included: ['Verified WhatsApp Business number', 'Portal and ad lead capture', 'Qualifying questions in up to 3 languages', 'Viewing booking with calendar sync', 'Reminders and one-tap reschedule', 'Hand-off to agents', 'Dashboard: leads, viewings, conversions', 'Staff training and a 30-day tune-up'],
    addOns: ['Listing sync to the website', 'Off-plan launch campaigns', 'Tenant and renewal flows', 'Voice line for callers'],
    notIncluded: ['Legal or mortgage advice', 'Replacing your CRM', 'Buying portal subscriptions'],
    groups: [
      ['Portals', ['Property Finder', 'Bayut', 'Rightmove', '99acres']],
      ['CRM', ['HubSpot', 'Zoho CRM', 'Salesforce']],
      ['Calendar', ['Google Calendar', 'Outlook']],
    ],
    weeks: [
      ['Set-up', 'Number verified, portals and CRM connected.', 'portal logins, agent list', 'lead sources and routing'],
      ['Build', 'Qualifying questions and messages written.', '30 minutes to review the messages', 'every buyer-facing message'],
      ['Pilot', 'Live on one project or team.', 'agent feedback', 'pilot results'],
      ['Launch', 'All listings live, agents trained.', 'a go-live date', 'the go-live date'],
    ],
    dataTitle: 'Built for buyer data and portal rules.',
    dataPoints: [
      ['Opt-in first', 'Follow-ups only after the buyer agrees; every consent is logged.'],
      ['Permit numbers shown', 'RERA and Trakheesi numbers come from your listing data.'],
      ['Data stays yours', 'Leads live in your CRM, not ours.'],
      ['Your local rules', 'Designed for DPDP, UAE PDPL and UK GDPR — checked with your adviser.'],
    ],
    related: [
      { kind: 'Industry', title: 'Real estate', href: '/industries/real-estate' },
      { kind: 'Service', title: 'WhatsApp AI chatbot', href: '/services/automate/whatsapp-ai-chatbot' },
      { kind: 'Service', title: 'CRM automation', href: '/services/automate/crm-automation' },
      { kind: 'Service', title: 'Email & WhatsApp marketing', href: '/services/grow/email-whatsapp-marketing' },
    ],
    good: ['Portal and ad leads reach you every day', 'Leads wait hours for a first reply', 'You use a CRM or calendar we can connect to'],
    notFit: ['Only a handful of leads a month → a shared inbox and alerts are enough', 'You sell only through referrals → start with your website instead'],
    ctaTitle: 'Answer first. Book the viewing.',
    image: img('/images/industries/real-estate-hero.jpg', 'Modern apartment building with glass balconies against a blue sky', 1200, 1800),
    faq: [
      [
        'Which portals can it read leads from?',
        'Property Finder, Bayut, Rightmove and 99acres, plus Meta and Google lead forms and your website. If a portal only sends leads by email, we read those emails and pass the lead on in the same way.',
      ],
      [
        'Can agents take over a chat?',
        'Yes. An agent can step in at any point, and the bot hands over on its own when a buyer asks for a person or a question needs one. The agent sees the whole conversation first.',
      ],
      [
        'How does it know which agent gets the lead?',
        'You set the routing rules with us in week one — by project, area, language or a simple rota. The viewing then goes into that agent’s calendar.',
      ],
      [
        'What does it cost?',
        'A one-time set-up fee for the fixed scope plus a monthly fee for hosting, WhatsApp messages and support. We give you the exact figure in writing after a 15-minute call.',
      ],
    ],
  },
  {
    slug: 'order-tracking-assistant',
    name: 'Order-tracking assistant',
    industry: 'e-commerce-d2c',
    industryLabel: 'E-commerce & D2C',
    engineTag: 'Automate — AI',
    title: '“Where is my order?” answered in seconds, day and night.',
    intro: 'A ready-made WhatsApp assistant for online stores: it answers order status from live courier data, starts returns and hands tricky cases to your team.',
    question: 'What is an order-tracking assistant?',
    answer:
      'It is a ready-made AI assistant that answers order, delivery and return questions on WhatsApp and your website, using live data from your store and couriers, and hands exceptions to your support team. Most stores go live in about 4 weeks.',
    liveIn: '4 weeks',
    worksWith: 'Your store and couriers',
    firstStep: 'Pilot on a share of your orders',
    problemTitle: 'The same question, all day long.',
    problemIntro: 'Buyers want to know where their parcel is. Your team copies tracking numbers from one screen to another.',
    points: [
      ['Manual', 'look-ups for every “Where is my order?”', 'Each one takes an agent away from harder cases.'],
      ['After hours', 'nobody is there to reply', 'Buyers who wait until morning are more likely to complain or cancel.'],
      ['By email', 'is how many returns still start', 'Each return becomes a long thread with missing details.'],
    ],
    flowTitle: 'Two sides of one order.',
    customerLabel: 'Buyer sees',
    businessLabel: 'Store gets',
    steps: ['Ask', 'Track', 'Change', 'Return', 'Come back'],
    customer: ['“Where is my order?” on WhatsApp', 'Live status and delivery window', 'Address or slot changed in chat', 'Return started in two taps', 'A reorder reminder at the right time'],
    business: ['Question answered without a ticket', 'Status pulled from the courier API', 'Change written back to the order', 'Return logged with reason and photos', 'Repeat-order rate in one dashboard'],
    demoTitle: 'Track an order at our demo store.',
    included: ['Verified WhatsApp Business number', 'Order status from your store and couriers', 'Address and slot changes', 'Returns flow with photos', 'Hand-off to your support team', 'Dashboard: tickets saved, returns, repeat orders', 'Staff training and a 30-day tune-up'],
    addOns: ['Abandoned-cart recovery', 'Product Q&A from your catalogue', 'Reorder reminders', 'Instagram DMs'],
    notIncluded: ['Refund decisions — your team approves them', 'Replacing your helpdesk', 'Courier contracts'],
    groups: [
      ['Store', ['Shopify', 'WooCommerce', 'Magento']],
      ['Couriers', ['Shiprocket', 'Aramex', 'Royal Mail']],
      ['Helpdesk', ['Zendesk', 'Freshdesk', 'Gorgias']],
    ],
    weeks: [
      ['Set-up', 'Number verified, store and couriers connected.', 'store access, courier list', 'order statuses and wording'],
      ['Build', 'Tracking, changes and returns flows written.', '30 minutes to review the messages', 'every buyer-facing message'],
      ['Pilot', 'Live for a share of orders.', 'support-team feedback', 'pilot results'],
      ['Launch', 'Live on every order, team trained.', 'a go-live date', 'the go-live date'],
    ],
    dataTitle: 'Built for buyer data and marketing rules.',
    dataPoints: [
      ['Opt-in first', 'Marketing messages only after the buyer agrees.'],
      ['Minimal data', 'Only the order data needed to answer the question.'],
      ['Data stays yours', 'Orders and chats stay in your store and helpdesk.'],
      ['Your local rules', 'Designed for consumer-protection rules, PECR and PDPL — checked with your adviser.'],
    ],
    related: [
      { kind: 'Industry', title: 'E-commerce & D2C', href: '/industries/e-commerce-d2c' },
      { kind: 'Service', title: 'WhatsApp AI chatbot', href: '/services/automate/whatsapp-ai-chatbot' },
      { kind: 'Service', title: 'API & systems integration', href: '/services/scale/api-systems-integration' },
      { kind: 'Service', title: 'E-commerce development', href: '/services/build/ecommerce-development' },
    ],
    good: ['Order-status questions fill your inbox', 'Buyers message you at night and at weekends', 'You use a store platform we can connect to'],
    notFit: ['Low order volume → a tracking page and email updates are enough', 'You sell only on marketplaces → their own messaging rules apply'],
    ctaTitle: 'Let the assistant answer “Where is my order?”',
    image: img('/images/industries/ecommerce.jpg', 'Packed cardboard boxes and tags for online orders', 1800, 1195),
    faq: [
      [
        'Which couriers does it support?',
        'Any courier or aggregator with a tracking API, such as Shiprocket, Aramex and Royal Mail. We confirm your full courier list on the first call before we agree the scope.',
      ],
      [
        'Can it start a return?',
        'Yes. The buyer picks the item and reason and adds photos in chat, and the return is logged in your store or helpdesk. Your team still approves refunds.',
      ],
      [
        'What happens when it can’t answer?',
        'It hands the chat to your support team in your helpdesk, with the order and conversation attached, so the buyer does not have to repeat themselves.',
      ],
      [
        'Will it send marketing messages?',
        'Only if you want it to and only to buyers who have opted in. Order updates and marketing are kept separate.',
      ],
    ],
  },
  {
    slug: 'b2b-export-lead-engine',
    name: 'B2B export lead engine',
    industry: 'manufacturing-export',
    industryLabel: 'Manufacturing & export',
    engineTag: 'Grow — Marketing',
    title: 'Find export buyers between trade fairs, not only at them.',
    intro: 'A ready-made lead engine for exporters: it finds buyers in your target markets, warms them up in their language and books calls with your sales team.',
    question: 'What is a B2B export lead engine?',
    answer:
      'It is a ready-made system that finds and qualifies importers and distributors in your target markets, runs outreach and follow-ups, answers first questions from your catalogue and books calls with your sales team. Most exporters go live in about 6 weeks on a fixed scope.',
    liveIn: '6 weeks',
    worksWith: 'Your CRM and email',
    firstStep: 'Pilot in one target market',
    problemTitle: 'Your next buyer is out there. They have never heard of you.',
    problemIntro: 'Many exporters rely on trade fairs and agents. Between fairs, the pipeline goes quiet.',
    points: [
      ['Fairs', 'bring in much of the new business', 'The rest of the year the pipeline is thin.'],
      ['Days', 'to answer a first RFQ', 'Buyers often ask several suppliers at once.'],
      ['Once', 'is as often as many leads are followed up', 'Interest fades before anyone calls back.'],
    ],
    flowTitle: 'Two sides of one deal.',
    customerLabel: 'Buyer sees',
    businessLabel: 'Sales team gets',
    steps: ['Find', 'Reach', 'Answer', 'Meet', 'Quote'],
    customer: ['A relevant message in their language', 'Product sheets and certifications', 'First questions answered from your catalogue', 'A call slot that suits their time zone', 'A clear quote from your sales team'],
    business: ['Target accounts by market and segment', 'Replies sorted by interest', 'Qualified leads in your CRM', 'Meetings booked in your calendar', 'Pipeline value by market in one dashboard'],
    demoTitle: 'Send an RFQ to our demo exporter.',
    included: ['Target market and buyer research', 'Outreach in up to 3 languages', 'RFQ answers from your catalogue', 'CRM set-up and lead scoring', 'Meeting booking', 'Pipeline dashboard', 'Monthly review for 3 months'],
    addOns: ['Export website and landing pages', 'Trade-fair follow-up campaigns', 'Distributor portal', 'Quote automation'],
    notIncluded: ['Buying lead lists', 'Freight and customs handling', 'Replacing your ERP'],
    groups: [
      ['CRM', ['HubSpot', 'Zoho CRM', 'Salesforce']],
      ['Outreach', ['LinkedIn', 'Email', 'WhatsApp Business API']],
      ['ERP', ['SAP Business One', 'Tally', 'Odoo']],
    ],
    weeks: [
      ['Set-up', 'Target markets, buyer profiles and CRM agreed.', 'product list, target markets', 'markets and buyer profiles'],
      ['Build', 'Outreach messages and catalogue answers written.', '30 minutes to review the messages', 'every buyer-facing message'],
      ['Pilot', 'Outreach live in one market.', 'sales-team feedback', 'pilot results'],
      ['Launch', 'All target markets live, dashboard handed over.', 'a go-live date', 'the go-live date'],
    ],
    dataTitle: 'Built for B2B outreach rules.',
    dataPoints: [
      ['Legitimate interest checked', 'Outreach only to business contacts with a clear reason.'],
      ['Easy opt-out', 'Every message includes a one-click way to stop.'],
      ['Data stays yours', 'Leads live in your CRM, not ours.'],
      ['Your local rules', 'Designed for UK GDPR, PECR and DPDP — checked with your adviser.'],
    ],
    related: [
      { kind: 'Industry', title: 'Manufacturing & export', href: '/industries/manufacturing-export' },
      { kind: 'Service', title: 'Performance marketing', href: '/services/grow/performance-marketing' },
      { kind: 'Service', title: 'CRM automation', href: '/services/automate/crm-automation' },
      { kind: 'Service', title: 'ERP & CRM solutions', href: '/services/build/erp-crm-solutions' },
    ],
    good: ['You export, or want to export, to more than one market', 'Your pipeline depends on trade fairs', 'Your sales team has time for new calls every week'],
    notFit: ['You have no capacity for new orders → fix production first', 'You sell only through one distributor → a partner portal fits better'],
    ctaTitle: 'Fill the pipeline between trade fairs.',
    image: img('/images/industries/manufacturing.jpg', 'Industrial plant with tanks, pipes and steel walkways'),
    faq: [
      [
        'Will it send cold messages?',
        'Only within each channel’s rules. Email goes to business contacts where there is a clear legitimate interest, with an easy opt-out; WhatsApp is used only after a buyer has opted in or written to you first.',
      ],
      [
        'Where do the buyer contacts come from?',
        'We research importers and distributors in your target markets from public sources such as company websites, trade directories and LinkedIn. We do not buy lead lists.',
      ],
      [
        'Who writes the messages?',
        'We draft them with you in week two, in up to 3 languages, and you approve every buyer-facing message before anything goes out.',
      ],
      [
        'Does it replace our sales team?',
        'No. It finds buyers, answers first questions and books calls; your sales team runs the meetings, quotes and negotiations.',
      ],
    ],
  },
  {
    slug: 'claims-automation-agent',
    name: 'Claims automation agent',
    industry: 'financial-services',
    industryLabel: 'Financial services',
    engineTag: 'Automate — AI',
    title: 'Claims collected, checked and routed — without the chasing.',
    intro: 'A ready-made AI agent for insurers, brokers and NBFCs: it collects claim documents on chat, checks them against your rules and routes each claim to the right handler.',
    question: 'What is a claims automation agent?',
    answer:
      'It is a ready-made AI agent that collects claim details and documents on WhatsApp or the web, checks them against your rules, flags gaps and routes each claim to the right handler with a full audit trail. Most teams go live in about 8 weeks.',
    liveIn: '8 weeks',
    worksWith: 'Your core system and document store',
    firstStep: 'Pilot on one claim type',
    problemTitle: 'Every claim waits on a missing document.',
    problemIntro: 'Claims often move by email and phone. Handlers spend their day chasing paperwork instead of deciding.',
    points: [
      ['Weeks', 'for a claim that waits on paperwork', 'Customers call to ask where it is.'],
      ['Missing', 'documents hold claims up', 'Every gap means another email and another wait.'],
      ['Manual', 're-keying from forms and emails', 'Errors creep in with every copy.'],
    ],
    flowTitle: 'Two sides of one claim.',
    customerLabel: 'Customer sees',
    businessLabel: 'Claims team gets',
    steps: ['Report', 'Upload', 'Check', 'Decide', 'Update'],
    customer: ['Reports the claim on WhatsApp or the web', 'Uploads photos and documents in chat', 'Hears at once if something is missing', 'Gets the decision with clear reasons', 'Status updates without calling'],
    business: ['Claim created with the right type', 'Documents read and filed', 'Checks run against your rules', 'Claim routed to the right handler', 'Turnaround and backlog in one dashboard'],
    demoTitle: 'Report a claim at our demo insurer.',
    included: ['Claim intake on WhatsApp and web', 'Document reading and checks', 'Rules for up to 3 claim types', 'Routing to handlers', 'Full audit trail', 'Dashboard: turnaround, backlog, gaps', 'Staff training and a 30-day tune-up'],
    addOns: ['More claim types', 'Fraud signals', 'Payments on approval', 'Voice line for callers'],
    notIncluded: ['Claim decisions — your handlers decide', 'Replacing your core system', 'Regulatory filings'],
    groups: [
      ['Core & CRM', ['Core system via API', 'Salesforce', 'HubSpot']],
      ['Documents', ['SharePoint', 'Google Drive', 'DocuSign']],
      ['Messaging', ['WhatsApp Business API', 'Email', 'SMS']],
    ],
    weeks: [
      ['Set-up', 'Claim types, rules and systems agreed.', 'claim types, current rules', 'claim types and rules'],
      ['Build', 'Intake, checks and routing built.', 'two hours with a senior handler', 'every customer-facing message'],
      ['Pilot', 'Live for one claim type.', 'handler feedback', 'pilot results'],
      ['Launch', 'All agreed claim types live, team trained.', 'a go-live date', 'the go-live date'],
    ],
    dataTitle: 'Built for regulated data from day one.',
    dataPoints: [
      ['Full audit trail', 'Every step logged with who, what and when.'],
      ['Humans decide', 'The agent checks and routes; your handlers decide.'],
      ['Data stays in-region', 'Hosted in your market, encrypted, with role-based access.'],
      ['Your local rules', 'Designed for FCA, RBI and UAE Central Bank expectations — checked with your adviser.'],
    ],
    related: [
      { kind: 'Industry', title: 'Financial services', href: '/industries/financial-services' },
      { kind: 'Service', title: 'Workflow automation', href: '/services/automate/workflow-automation' },
      { kind: 'Service', title: 'AI agent development', href: '/services/automate/ai-agent-development' },
      { kind: 'Service', title: 'Security & compliance', href: '/services/scale/security-compliance' },
    ],
    good: ['You handle a steady flow of claims or requests every week', 'Claims stall on missing documents', 'Your core system has an API or export'],
    notFit: ['Only a few claims a month → a better form and checklist are enough', 'You need automated claim decisions → we keep humans deciding'],
    ctaTitle: 'Complete claims. Fewer chasers.',
    image: img('/images/cases/meridian-capital.jpg', 'Laptop and printed charts on an office desk', 1800, 1202),
    faq: [
      [
        'Does it decide claims?',
        'No. It collects, checks and routes; a person at your firm decides every claim. The agent only tells the customer the decision your handler has made.',
      ],
      [
        'Which documents can it read?',
        'Photos, PDFs and scans such as invoices, ID, policy schedules and reports. Anything it cannot read clearly is flagged for a handler rather than guessed.',
      ],
      [
        'Can it connect to our core system?',
        'Yes, if the core system has an API or a regular export. If not, we agree a workaround, such as a shared folder or queue, on the first call.',
      ],
      [
        'Where is the data kept?',
        'Hosted in your market, encrypted and with role-based access. Every step is logged in the audit trail, and retention follows your policy.',
      ],
    ],
  },
]

function draft(p: Pack): Solution {
  return {
    slug: p.slug,
    name: p.name,
    industry: p.industry,
    industryLabel: p.industryLabel,
    engineTag: p.engineTag,
    hero: {
      title: p.title,
      intro: p.intro,
      facts: [
        { label: 'Live in', value: p.liveIn },
        { label: 'Scope', value: 'Fixed scope, fixed price' },
        { label: 'Works with', value: p.worksWith },
      ],
      image: p.image,
    },
    shortAnswer: {
      question: p.question,
      answer: p.answer,
      facts: [
        { label: 'Live in', value: `${p.liveIn} · fixed scope` },
        { label: 'Works with', value: p.worksWith },
        { label: 'First step', value: p.firstStep },
      ],
    },
    problem: { title: p.problemTitle, intro: p.problemIntro, points: p.points.map(([value, title, text]) => ({ value, title, text })) },
    flow: {
      title: p.flowTitle,
      intro: 'What your customer sees, and what lands with your team — at every step.',
      steps: p.steps,
      customerLabel: p.customerLabel,
      businessLabel: p.businessLabel,
      customer: p.customer,
      business: p.business,
    },
    demo: {
      title: p.demoTitle,
      text: 'Scan the code or message “Hi” to the demo number. It is the exact assistant we install — just with pretend data. Nothing you type is kept after 24 hours.',
      image: clinic.demo.image,
    },
    scope: { intro: clinic.scope.intro, included: p.included, addOns: p.addOns, notIncluded: p.notIncluded },
    worksWith: { groups: p.groups.map(([name, items]) => ({ name, items })) },
    plan: {
      title: `Live in ${p.liveIn}`,
      weeks: p.weeks.map(([title, text, fromYou, signOff]) => ({ title, text, fromYou, signOff })),
    },
    data: { eyebrow: 'Data & consent', title: p.dataTitle, points: p.dataPoints.map(([title, text]) => ({ title, text })) },
    related: p.related,
    fit: { good: p.good, notFit: p.notFit },
    faq: { title: 'Teams usually ask.', items: p.faq.map(([q, a]) => ({ q, a })) },
    cta: { title: p.ctaTitle, intro: 'Try the demo yourself, then book 15 minutes — we will tell you what it would take for your business.' },
  }
}

/** Same order as the Industries mega menu "Popular solutions". */
export const solutions: Solution[] = [draft(packs[0]), clinic, draft(packs[1]), draft(packs[2]), draft(packs[3])]

export const solutionBySlug = (slug: string) => solutions.find((s) => s.slug === slug)
