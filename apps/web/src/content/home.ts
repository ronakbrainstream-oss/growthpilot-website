// Home page copy — mirrors Figma "Home — Desktop 1440 (MAIN)" (node 17:2130) as of 1 Dec 2026.
// Static for now; moves to a Payload "Home" global / collections in DEV2.
// Every number, client and quote here is DUMMY until confirmed — see docs/generated/dummy-data-register.md.

export const hero = {
  announcement: { tag: 'New', text: 'AI voice agents are now live', href: '/services/automate/voice-ai-agents' },
  titleLines: ['Build. Grow. Automate.', 'All with AI.'],
  intro:
    'One senior team that engineers your website, software, marketing and AI automation — and the cloud and data underneath. Measured in results, not activity.',
  primaryCta: { label: 'Book a 15-min call', href: '/contact#book' },
  secondaryCta: { label: 'Talk to a human strategist', href: '/contact' },
  socialProof: {
    text: 'Loved by founders in 9 countries',
    avatars: ['/images/home/avatar-1.jpg', '/images/home/avatar-2.jpg', '/images/home/avatar-3.jpg', '/images/home/avatar-4.jpg'],
  },
  stats: [
    { value: '120+', label: 'projects delivered' },
    { value: '$18M+', label: 'client revenue' },
  ],
  liveCard: {
    title: 'growthpilot / live-client-system',
    summary: 'Today: 128 leads · 0 missed · 41 booked',
    events: [
      { time: '10:42', source: 'Meta ad', text: 'New lead — 3-bedroom home enquiry', status: 'New', tone: 'outline' },
      { time: '10:42', source: 'WhatsApp AI', text: 'Replied in 4 seconds, qualified budget and location', status: 'Sent', tone: 'lime' },
      { time: '10:43', source: 'AI agent', text: 'Budget $450k · intent score 92/100', status: 'Hot', tone: 'ember' },
      { time: '10:43', source: 'CRM + calendar', text: 'Deal created · viewing booked Sat 11:00 AM', status: 'Booked', tone: 'lime' },
    ],
  },
} as const

export const trustedBy = {
  label: 'Trusted by founders and teams worldwide',
  ratings: [
    { source: 'Clutch', score: '5.0', logo: '/images/logos/clutch-logotype.svg', logoWidth: 58, logoHeight: 17, showName: false },
    { source: 'Google', score: '4.9', logo: '/images/logos/google-g.svg', logoWidth: 20, logoHeight: 20, showName: true },
    { source: 'G2', score: '4.8', logo: '/images/logos/g2.svg', logoWidth: 20, logoHeight: 20, showName: true },
  ],
  // Placeholder client marks (fictional) — replace with real logos only with written permission.
  clients: [
    { name: 'Northpeak Realty', logo: '/images/logos/northpeak-realty.svg', width: 183, height: 26 },
    { name: 'Haven Clinics', logo: '/images/logos/haven-clinics.svg', width: 144, height: 26 },
    { name: 'Atlas Export', logo: '/images/logos/atlas-export.svg', width: 131, height: 26 },
    { name: 'Brightside Academy', logo: '/images/logos/brightside-academy.svg', width: 203, height: 34 },
    { name: 'lumora', logo: '/images/logos/lumora.svg', width: 99, height: 26 },
    { name: 'Kairo Labs', logo: '/images/logos/kairo-labs.svg', width: 154, height: 26 },
    { name: 'orbitly', logo: '/images/logos/orbitly.svg', width: 95, height: 26 },
  ],
}

export const shortAnswer = {
  question: 'What is growthpilot.ai?',
  answer:
    'growthpilot.ai is a software, marketing and AI automation partner for small and mid-sized businesses in India, the UAE and the UK. One accountable team builds your website or app, brings qualified buyers, automates repetitive work with AI agents and runs the cloud underneath — measured against one business number.',
  updated: { iso: '2026-11-30', label: '30 Nov 2026' },
  reviewer: 'Arjun Mehta, Co-founder',
  facts: [
    { label: 'Founded', value: '2019 · 60+ people' },
    { label: 'Markets', value: 'India · UAE · UK' },
    { label: 'Work models', value: 'Fixed projects · retainers · dedicated teams' },
  ],
}

export const pains = {
  eyebrow: 'Sound familiar?',
  title: 'You’re spending more and growing less.',
  intro:
    'If any of these sound like your business, you are not behind. You are stuck where most growing companies get stuck.',
  answer: 'That’s why we built the GrowthPilot System™, one connected engine for all of it.',
  cta: { label: 'See how it works', href: '#system' },
  items: [
    {
      title: 'Leads go cold before anyone replies',
      text: 'Enquiries wait hours for a call-back. By then they have booked with someone faster.',
    },
    {
      title: 'Three vendors, zero accountability',
      text: 'Your developer, ad agency and automation freelancer each blame the other when numbers drop.',
    },
    {
      title: 'AI tools you paid for, nobody uses',
      text: 'Subscriptions pile up, but nothing is connected to your sales process or your team.',
    },
    {
      title: 'Reports full of clicks, not revenue',
      text: 'Every month brings a new dashboard, but nobody can say which campaign made you money.',
    },
  ],
}

export type EngineIcon = 'build' | 'grow' | 'automate' | 'scale'

export const system = {
  eyebrow: '01 — The GrowthPilot System™',
  title: 'Four engines. One system. Zero hand-offs.',
  intro:
    'The GrowthPilot System™ connects your website, marketing, automation and cloud in one place — planned, built and run by one accountable team.',
  engines: [
    {
      icon: 'build' as EngineIcon,
      verb: 'Build.',
      keyword: 'AI development',
      text: 'Websites, e-commerce, mobile apps, custom software and AI agents trained on your data.',
      chips: ['Websites', 'Apps', 'Software', 'AI agents'],
      link: { label: 'Explore development', href: '/services/build' },
    },
    {
      icon: 'grow' as EngineIcon,
      verb: 'Grow.',
      keyword: 'AI marketing',
      text: 'Performance ads, SEO and GEO so ChatGPT and Gemini recommend you, plus AI content.',
      chips: ['Ads', 'SEO + GEO', 'Content', 'Social'],
      link: { label: 'Explore marketing', href: '/services/grow' },
    },
    {
      icon: 'automate' as EngineIcon,
      verb: 'Automate.',
      keyword: 'AI automation',
      text: 'WhatsApp AI, voice agents, CRM pipelines and workflows that work around the clock.',
      chips: ['WhatsApp AI', 'Voice AI', 'CRM', 'Workflows'],
      link: { label: 'Explore automation', href: '/services/automate' },
      highlight: true,
    },
    {
      icon: 'scale' as EngineIcon,
      verb: 'Scale.',
      keyword: 'Cloud & data',
      text: 'Cloud, DevOps, data platforms and live dashboards — the secure foundation that keeps everything fast and measurable.',
      chips: ['Cloud', 'DevOps', 'Data', 'Dashboards'],
      link: { label: 'Explore cloud & data', href: '/services/scale' },
      loop: true,
    },
  ],
  rollout: {
    label: 'How it rolls out',
    summary: 'Live in 5 weeks · one dedicated team',
    steps: [
      { when: 'Week 1', title: 'Discover', text: 'Free call, audit and 90-day roadmap', icon: 'search' },
      { when: 'Weeks 2–4', title: 'Set up', text: 'Website, AI chatbot, CRM and tracking', icon: 'settings' },
      { when: 'Week 5', title: 'Go live', text: 'Ads live, automations on, team trained', icon: 'rocket' },
      { when: 'Month 2+', title: 'Optimise', text: 'Weekly optimisation and monthly ROI review', icon: 'trending' },
    ] as const,
  },
  link: { label: 'See the full process and all services', href: '/services' },
}

export const work = {
  eyebrow: '02 — Work',
  title: 'Proof, not promises.',
  intro: 'A few of the growth systems we have built. Each case study shows the problem, the build and the numbers.',
  allLink: { label: 'View all case studies', href: '/work' },
  featured: {
    tag: 'Real estate · UAE',
    title: 'How a property brokerage stopped losing portal leads with WhatsApp AI',
    image: { src: '/images/home/case-real-estate.jpg', alt: 'Bright furnished show-apartment living room with a blue sofa', width: 1800, height: 1201 },
    metrics: [
      { value: '3.4×', label: 'more listing visits in 60 days' },
      { value: '<5 sec', label: 'first reply to every lead' },
    ],
    href: '/work/northpeak-realty',
  },
  more: [
    {
      tag: 'Healthcare · India',
      title: 'An AI booking assistant and reminders for a multi-location clinic group',
      result: '−62% no-shows',
      detail: '2,400 bookings a month, automated',
      href: '/work' /* LAUNCH CHECK: no haven-clinics case page yet */,
    },
    {
      tag: 'Manufacturing · Italy',
      title: 'B2B lead generation and CRM automation for an industrial exporter',
      result: '$1.2M pipeline in 6 months',
      detail: '−41% cost per qualified lead',
      href: '/work' /* LAUNCH CHECK: no atlas-export case page yet */,
    },
  ],
  industriesLabel: 'Industries we serve',
  industries: [
    { label: 'Real estate', href: '/industries/real-estate' },
    { label: 'Healthcare', href: '/industries/healthcare-clinics' },
    { label: 'Manufacturing & export', href: '/industries/manufacturing-export' },
    { label: 'Education', href: '/industries/education-coaching' },
    { label: 'E-commerce & D2C', href: '/industries/e-commerce-d2c' },
  ],
}

export const review = {
  eyebrow: '03 — Reviews',
  quote: 'We cut three vendors down to one team — and our cost per lead dropped 41% in one quarter.',
  author: { name: 'James O.', role: 'CEO, e-commerce brand · London', avatar: '/images/home/avatar-2.jpg' },
  results: [
    { value: '−41%', label: 'cost per lead' },
    { value: '2×', label: 'orders' },
    { value: '3 → 1', label: 'vendors' },
  ],
  links: [
    { label: 'Watch James’s story (1:42)', href: '/work#stories' },
    { label: 'Read all 12 reviews', href: '/work#stories' /* LAUNCH CHECK: no /reviews page in Figma */ },
  ],
}

export const whyUs = {
  eyebrow: '04 — Why us',
  title: 'What changes when you switch to us.',
  intro: 'Six places agency projects usually go wrong — and how we run each one instead.',
  link: { label: 'See all six promises we put in every contract', href: '/about#how-we-work' },
  columns: { typical: 'Typical agency', us: 'growthpilot.ai' },
  rows: [
    { topic: 'Price', typical: 'The estimate grows after kick-off', us: 'Written scope and a fixed price within 5 business days' },
    { topic: 'Approvals', typical: 'Work moves on without you', us: 'You sign off every step before we move on' },
    { topic: 'After launch', typical: 'Hand-over, then silence', us: 'The same team stays for support, fixes and growth' },
    { topic: 'Search & AI answers', typical: 'SEO bolted on after launch', us: 'SEO, AEO and GEO built into every page from day one' },
    { topic: 'Your data', typical: 'May be used to train AI tools', us: 'Never used to train AI models — written into the contract' },
    { topic: 'Ownership', typical: 'Code and accounts in the agency’s name', us: 'You own the code, IP and every account from day one' },
  ],
}

export const waysToWork = {
  eyebrow: '05 — Ways to work',
  title: 'Pick how we work together.',
  intro: 'No public price list. Every engagement starts with a free 15-min call and a written scope you approve first.',
  criteria: ['Best for', 'How you pay', 'You get', 'Commitment', 'Typical start'],
  models: [
    {
      kicker: 'Project',
      name: 'Fixed scope',
      values: [
        'A new website, app or AI agent with a clear brief',
        'Fixed quote, paid by milestone',
        'Build, launch and 30 days of support',
        'Ends at launch',
        '4–12 week project',
      ],
      cta: { label: 'Discuss this option', href: '/contact' },
    },
    {
      kicker: 'Growth partner',
      badge: 'Most chosen',
      name: 'Monthly retainer',
      values: [
        'Ongoing ads, SEO, content and automation',
        'One monthly fee',
        'One team, monthly report tied to revenue',
        'Cancel with 30 days’ notice',
        '3+ months',
      ],
      cta: { label: 'Book a 15-min call', href: '/contact#book' },
      featured: true,
    },
    {
      kicker: 'Dedicated team',
      name: 'Dedicated team',
      values: [
        'Growing and mid-market teams that need engineers fast',
        'Monthly, per engineer — full or part-time',
        'AI, web and mobile engineers in your tools',
        'Scale up or down monthly',
        'Within 7 days',
      ],
      cta: { label: 'Discuss this option', href: '/dedicated-teams' },
    },
  ],
}

export const faq = {
  eyebrow: '06 — FAQ',
  title: 'Questions founders ask us.',
  intro: 'Still unsure? Ask us anything in the form below.',
  cta: { label: 'Contact us', href: '#consultation' },
  items: [
    {
      q: 'What does an AI marketing and automation agency do?',
      a: 'We build your digital assets (website, app or software), bring in customers with AI-powered ads, SEO and content, and automate follow-up with WhatsApp AI, CRM and AI agents, so leads turn into sales without manual chasing.',
    },
    {
      q: 'How much does AI automation cost for a small business?',
      a: 'It depends on scope. Most first projects are a fixed price agreed after a 15-minute call, and running costs — AI usage and WhatsApp fees — are capped monthly. You get the exact figure in writing within 5 business days, before you commit to anything.',
    },
    {
      q: 'Is my business data safe? Do you train AI on it?',
      a: 'Your data stays yours. We never use client data to train AI models, we sign an NDA on request, and access is limited to your project team.',
    },
    {
      q: 'Can the WhatsApp AI chatbot reply in multiple languages?',
      a: 'Yes. It replies in English, Hindi and Arabic out of the box, and we can add other languages your customers use. It detects the language of each message and answers in kind, with a human handoff when it is unsure.',
    },
    {
      q: 'What is GEO and why does my business need it?',
      a: 'GEO (generative engine optimisation) helps your brand appear in answers from ChatGPT, Gemini and Google’s AI results. More buyers now ask AI before they search, so being cited there brings qualified visits that traditional SEO alone can miss.',
    },
    {
      q: 'Do you work with clients in my country?',
      a: 'We work with businesses in India, the UAE and the UK, with teams in matching time zones. Contracts and invoices are local — in INR, AED or GBP — and every build follows that market’s data and messaging rules.',
    },
    {
      q: 'How soon will we see results?',
      a: 'Most clients see the first result within 4 to 8 weeks: an AI agent or workflow live on real traffic, or a new website launched. Search and ads usually show clear movement in 60 to 90 days. We agree the number to watch on day one.',
    },
  ],
}

export const consultation = {
  eyebrow: '07 — Free consultation',
  title: 'Tell us your goal. Get a free plan.',
  intro: 'Share your goal in a few lines. We will show you exactly where you are losing leads, and how to fix it.',
  nextLabel: 'What happens next',
  steps: [
    { title: 'We reply within 1 business day', text: 'A senior strategist reads your message, not a bot.' },
    { title: 'A quick 15-min call', text: 'Video or WhatsApp, at a time that suits you.' },
    { title: 'Your free growth plan', text: '3 priority fixes and the right solution for your budget.' },
  ],
  trust: [
    { icon: 'nda', text: 'NDA signed before you share' },
    { icon: 'code', text: 'You own the code, data and accounts' },
    { icon: 'bot', text: 'We never train AI on your data' },
    { icon: 'shield', text: 'GDPR-ready, secure by default' },
  ] as const,
  trustLine: ['100% free', 'No spam, ever'],
  callAlternative: { lead: 'Prefer to talk?', label: 'Book a 15-min call instead', href: '/contact#book' },
}
