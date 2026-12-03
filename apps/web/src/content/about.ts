/**
 * About copy — Figma "About — Desktop 1440 (/about)". Marked DUMMY in Figma: numbers, client names, founder quote,
 * leadership names, client quotes, partners, office addresses/entities, giving-back figures. FAQ answers 2–6 are
 * drafts (Figma writes answer 1 only). Partners are names only — no logos until each brand approves.
 * LAUNCH CHECK: show only partnerships and certifications we actually hold.
 */
import type { Img } from './service-details'

export const hero = {
  title: 'Small enough to care. Senior enough to deliver.',
  intro:
    'We are a team of strategists, engineers and marketers who build, grow, automate and scale businesses — for fast-growing SMEs and mid-market teams in India, the UAE and the UK.',
  image: { src: '/images/about/team-hero.jpg', alt: 'Four colleagues talking around a table in a bright office with yellow shelves', width: 1800, height: 1166 } satisfies Img,
}

export const shortAnswer = {
  question: 'Who is growthpilot.ai?',
  answer:
    'growthpilot.ai is an independent software, growth and AI partner founded in 2019, with 60+ people serving businesses in India, the UAE and the UK. We build, market, automate and run systems for small and mid-sized companies — and publish every result with its starting point and source.',
  facts: [
    { label: 'Founded', value: '2019' },
    { label: 'Team', value: '60+ people' },
    { label: 'Projects', value: '120+ delivered' },
  ],
}

export const numbers = {
  stats: [
    { value: '2019', label: 'founded' },
    { value: '60+', label: 'people, all in-house' },
    { value: '120+', label: 'projects delivered' },
    { value: '92%', label: 'clients still with us after 12 months*' },
  ],
  footnote: '* Projects counted since 2019. Retention = clients who started a retainer and were still active 12 months later.',
  clients: ['Northpeak Realty', 'Haven Clinics', 'Atlas Export', 'Brightside Academy', 'Lumora', 'Kairo Labs', 'Orbitly'],
}

export const purpose = {
  title: 'Make technology pay for itself — for every business we work with.',
  points: [
    { title: 'A number before we start', text: 'Every engagement agrees one business metric in week one — leads, hours saved, revenue or cost.' },
    { title: 'Reported every month', text: 'You see that metric in a plain report, next to what we spent.' },
    { title: 'Honest when it isn’t working', text: 'If the number doesn’t move in 90 days, we change the plan or tell you to stop.' },
  ],
}

export const story = {
  title: 'We started because three vendors kept failing one client.',
  text: 'Our founders ran a development studio and kept seeing the same thing: a client’s website team, ad agency and automation freelancer each blamed the others when numbers dropped. So we built one senior team that owns the whole system — and the result.',
  attribution: '— Arjun Mehta, Co-founder & CEO',
  milestones: [
    { year: '2019', title: 'Started as a 6-person web studio', text: 'Learned what clients actually need: results, not deliverables.' },
    { year: '2021', title: 'Added performance marketing', text: 'Clients asked who would bring traffic to the sites we built.' },
    { year: '2023', title: 'Launched AI & automation practice', text: 'WhatsApp AI and CRM automation became the fastest way to show ROI.' },
    { year: '2024', title: 'Opened UAE and UK client offices', text: 'To work in our clients’ time zones, not ours.' },
    { year: '2025', title: 'Added cloud & data (Scale)', text: 'Growing clients needed platforms that could carry the load.' },
    { year: '2026', title: '60+ people, one accountable team', text: 'Still senior-led. Still one team per client.' },
  ],
}

export const promises = {
  title: 'Six promises we put in every contract.',
  intro: 'Not values on a wall — the way every engagement actually runs.',
  items: [
    { title: 'Senior people lead every engagement', text: 'The strategist and engineer you meet in week one stay with you. No hand-off to juniors.' },
    { title: 'The person who scopes it builds it', text: 'No sales layer. The quote comes from the people who will do the work.' },
    { title: 'One team across web, marketing, AI and cloud', text: 'Nothing falls between vendors, because there is only one.' },
    { title: 'You own everything from day one', text: 'Code, data, prompts, ad accounts and documentation are yours.' },
    { title: 'We tell you when you are wrong', text: 'If an idea won’t pay back, we say so before you spend on it.' },
    { title: 'A founder is one message away', text: 'Every client has a direct line to a co-founder. Escalation takes one step.' },
  ],
}

export const engage = {
  title: 'Clear steps. Three ways to work.',
  intro: 'Every project follows the same four stages. You choose the commercial model that fits.',
  stages: [
    { time: '1–2 weeks', title: 'Discover', text: 'Goals, audit and a written plan with one success metric.' },
    { time: '2-week sprints', title: 'Build', text: 'Weekly demos; you see working software early.' },
    { time: '1 week', title: 'Launch', text: 'Go live with training, monitoring and a rollback plan.' },
    { time: 'Monthly', title: 'Run & grow', text: 'Support, optimisation and a monthly results review.' },
  ],
  models: [
    { title: 'Monthly retainer', text: 'Marketing, automation and ongoing improvement', term: 'Cancel with 30 days’ notice', href: '/contact?topic=retainer#contact-form' },
    { title: 'Fixed-scope project', text: 'Websites, apps and AI agents with a clear brief', term: 'Fixed quote, paid by milestone', href: '/contact?topic=project#contact-form' },
    { title: 'Dedicated team', text: 'Engineers who join your team for months', term: 'Scale up or down monthly', href: '/dedicated-teams' },
  ],
}

export const leaders = {
  title: 'The people you will actually work with.',
  intro: 'Every client works directly with at least one of us.',
  people: [
    { initials: 'AM', name: 'Arjun Mehta', role: 'Co-founder & CEO', text: '15 years building web and software products. Leads strategy and every new engagement.' },
    { initials: 'SK', name: 'Sara Khan', role: 'Co-founder & Head of Engineering', text: 'Software architect for SaaS, cloud and AI platforms. Owns delivery quality.' },
    { initials: 'DB', name: 'Daniel Brooks', role: 'Head of Growth', text: 'Runs performance marketing, SEO and GEO for clients in the UAE and UK.' },
    { initials: 'NI', name: 'Neha Iyer', role: 'Head of AI & Data', text: 'Builds AI agents, RAG systems and data platforms that reach production.' },
  ],
  // LAUNCH CHECK: real LinkedIn profile URLs.
  linkedin: 'https://www.linkedin.com/',
}

export const voices = {
  lead: {
    quote: '“It feels like having a senior in-house team — they think about our business, not just the ticket in front of them.”',
    author: 'Lena T. · Operations director, Kestrel Logistics · UK',
  },
  more: [
    { quote: '“Clear scope, weekly updates and real numbers in every report.”', author: 'Rahul K. · Director, clinic group · India' },
    { quote: '“Our ads, website and WhatsApp bot finally work as one system.”', author: 'Omar A. · Owner, real-estate brokerage · UAE' },
    { quote: '“They told us not to build a feature — and saved us three months.”', author: 'James O. · COO, Meridian Capital · UK' },
  ],
}

export const serve = {
  title: 'Industries we know well. Platforms we build on.',
  intro: 'Show only partnerships and certifications we actually hold.',
  partners: ['HubSpot', 'AWS', 'Meta', 'Shopify', 'n8n', 'Azure'],
  iso: 'ISO 27001 — in progress, audit planned for 2026. We will publish the certificate when it is issued.',
}

export const offices = {
  title: 'Close to our clients, in their time zone.',
  intro: 'One team, three locations. Work moves across time zones, so projects keep moving while you sleep.',
  rows: [
    { location: 'India — delivery centre', role: 'Engineering, AI, data and design teams', hours: 'Mon–Fri · 9:30–18:30 IST', email: 'india@growthpilot.ai' },
    { location: 'UAE — client office', role: 'Strategy, sales and marketing for the Middle East', hours: 'Sun–Thu · 9:00–18:00 GST', email: 'uae@growthpilot.ai' },
    { location: 'UK — client office', role: 'Strategy and account leadership for Europe', hours: 'Mon–Fri · 9:00–17:30 GMT', email: 'uk@growthpilot.ai' },
  ],
  entities:
    'Registered entities: GrowthPilot Technologies Pvt. Ltd. (India) · GrowthPilot FZ-LLC (UAE) · GrowthPilot Ltd (UK). Company numbers shown in the footer.',
}

export const givingBack = {
  title: 'We train the next generation of builders.',
  text: 'Every year we run a free 12-week web and AI programme for 30 students from smaller towns. 40% of past graduates now work in tech.',
  note: 'Still in progress: our first sustainability report, planned for 2026.',
  playbooksTitle: 'Our methods, written down.',
  playbooks: [
    { label: 'The 90-day growth system playbook', href: '/insights#playbooks' },
    { label: 'How we scope an AI agent in one week', href: '/insights/scope-an-ai-agent-in-one-week' },
    { label: 'Website launch checklist (68 points)', href: '/insights#playbooks' },
  ],
}

export const careers = {
  title: 'Do the best work of your career — with people who care about the result.',
  points: [
    'Small senior teams — real ownership from day one',
    'Work across web, marketing, AI and cloud',
    'Learning budget and certifications paid by us',
    'Hybrid work across India, UAE and UK',
  ],
  image: { src: '/images/about/careers.jpg', alt: 'Colleagues around a meeting table with laptops while one presents at a whiteboard', width: 1800, height: 1200 } satisfies Img,
  // LAUNCH CHECK: no careers page yet — roles go through the contact form.
  roles: { label: 'See open roles', href: '/careers' },
  life: { label: 'Life at growthpilot', href: 'https://www.linkedin.com/' },
}

export const faq = {
  title: 'Questions before you work with us.',
  items: [
    { q: 'Who will actually work on my project?', a: 'A senior strategist and senior engineers from our in-house team. No freelancers, no outsourcing to other agencies.' },
    { q: 'Do you sign an NDA?', a: 'Yes — before you share any detail. Ask for one in the contact form and we send it for e-signature first.' },
    { q: 'Who owns the code, data and ad accounts?', a: 'You do, from day one. Code sits in your repository, ad accounts in your name, and we hand over documentation as we go.' },
    { q: 'How do you handle time zones?', a: 'Your lead works your hours with at least four hours of overlap. Delivery continues in India while you sleep.' },
    { q: 'How big is your team?', a: '60+ people, all in-house, across engineering, AI, marketing, design and cloud.' },
    { q: 'Can we start small?', a: 'Yes. Many clients start with a two-week audit or a single fixed-scope project before a retainer.' },
  ],
}

export const cta = {
  eyebrow: 'Next step',
  title: 'Talk to the people who will build it.',
  intro: 'A 15-minute call with a co-founder or senior lead. You leave with a clear view of what to do first — whether or not we work together.',
  email: 'hello@growthpilot.ai',
  facts: [
    { label: 'Reply', text: 'Within one business day' },
    { label: 'Call', text: '15 minutes, no sales script' },
    { label: 'Engagements', text: 'Retainers · projects · dedicated teams' },
  ],
}
