/**
 * Engine hub copy — template from Figma "Engine hub — Desktop 1440 (TEMPLATE /services/[engine] — Automate)" (70:8098).
 * Automate mirrors Figma word for word. Build, Grow and Scale follow the dev note (70:8650): section 2 compares
 * the engine's three typical starting points, section 5 becomes the engine's quality standard.
 * DUMMY: engine stats, durations/deliverables, results, 90-day path and most FAQ answers — need business sign-off.
 * Service names come from service-catalogue.ts (must match the mega menu); rows here reference them by slug.
 */
import type { EngineKey } from './service-catalogue'

export type StandardIcon = 'users' | 'check' | 'shield' | 'chart' | 'code' | 'handover' | 'target' | 'gauge'

export type Signature =
  | {
      kind: 'workflow'
      eyebrow: string
      title: string
      intro: string
      example: string
      steps: { actor: 'Customer' | 'Agent' | 'Your team' | 'System'; title: string; text: string; checkpoint?: boolean }[]
      before: { value: string; label: string }
      after: { value: string; label: string }
    }
  | {
      kind: 'stack'
      eyebrow: string
      title: string
      intro: string
      layers: { name: string; items: string[]; why: string }[]
      handover: string[]
    }
  | {
      kind: 'report'
      eyebrow: string
      title: string
      intro: string
      period: string
      kpis: { label: string; value: string; delta: string }[]
      channels: { name: string; leads: number }[]
      notes: { title: string; text: string }[]
    }
  | {
      kind: 'reliability'
      eyebrow: string
      title: string
      intro: string
      metrics: { value: string; label: string; note: string }[]
      cost: { before: string; after: string; label: string }
      stages: { title: string; text: string; rollback: string }[]
    }

export type EngineHub = {
  label: string
  title: string
  intro: string
  heroImage: { src: string; alt: string; width: number; height: number }
  secondaryCta: { label: string; href: string }
  stats: { value: string; label: string }[]
  shortAnswer: { question: string; answer: string; facts: { label: string; value: string }[] }
  compare: {
    title: string
    intro: string
    options: {
      name: string
      title: string
      text: string
      example: string
      chooseWhen: string
      typicalBuild: string
      mostAsked?: boolean
    }[]
  }
  services: {
    eyebrow: string
    title: string
    groups: {
      name: string
      items: { slug: string; does: string; firstVersion: string; youGet: string; mostAsked?: boolean }[]
    }[]
  }
  results: { metric: string; label: string; client: string; service: string; href: string }[]
  standards: { eyebrow: string; title: string; intro: string; items: { icon: StandardIcon; title: string; text: string }[] }
  path: { when: string; title: string; text: string; signOff: string; model: string }[]
  faq: { title: string; items: { q: string; a: string }[] }
  cta: { title: string; intro: string }
  /** The one section only this engine has (see design-assets/engine-hub-differentiation.md). */
  signature: Signature
  /** Hero composition — each hub frames its photo differently. */
  heroLayout: 'split' | 'band' | 'portrait' | 'fullBleed'
}

/** Short-answer byline, shared by all four hubs. */
export const engineHubMeta = { updated: { iso: '2026-11-30', label: '30 Nov 2026' }, reviewer: 'Arjun Mehta, Co-founder' }

export const engineHubs: Record<EngineKey, EngineHub> = {
  automate: {
    label: 'Engine 03 — Automate · AI',
    title: 'AI that does the repetitive work.',
    intro:
      'Agents and workflows that answer, qualify, book and update your systems — with a human in the loop where it matters. Ten services, one team, measured against one number.',
    heroImage: {
      src: '/images/engines/automate.jpg',
      alt: 'Laptop showing code on a desk by a window',
      width: 1800,
      height: 1198,
    },
    secondaryCta: { label: 'Get an AI readiness check', href: '/contact?topic=ai-readiness' },
    stats: [
      { value: '18', label: 'agents in production' },
      { value: '4–6 wks', label: 'typical pilot' },
      { value: '0', label: 'agents launched without testing' },
    ],
    shortAnswer: {
      question: 'What is AI automation for a business?',
      answer:
        'AI automation uses agents, chatbots and workflows to handle repetitive work — answering enquiries, qualifying leads, booking appointments and updating your CRM — with a person stepping in for anything sensitive. A first version usually goes live in 1–8 weeks, depending on whether you need a workflow, a chatbot or an agent.',
      facts: [
        { label: 'Services', value: '10 in this engine' },
        { label: 'First version', value: '1–8 weeks' },
        { label: 'Safeguards', value: 'Human handoff · tested before launch' },
      ],
    },
    compare: {
      title: 'Workflow, chatbot or agent?',
      intro: 'Not everything needs AI. We start with the simplest thing that moves your number.',
      options: [
        {
          name: 'Workflow automation',
          title: 'Rules, no AI',
          text: 'Moves data between tools when something happens.',
          example: 'New form lead → CRM → WhatsApp alert to the agent',
          chooseWhen: 'The steps are always the same',
          typicalBuild: '1–3 weeks',
        },
        {
          name: 'AI chatbot',
          title: 'Answers questions',
          text: 'Replies to customers from your content, 24/7.',
          example: '“Is this flat still available?” answered in seconds',
          chooseWhen: 'Questions repeat, actions are simple',
          typicalBuild: '3–5 weeks',
        },
        {
          name: 'AI agent',
          title: 'Decides and acts',
          text: 'Understands, decides the next step and uses your systems.',
          example: 'Qualifies a buyer, books a viewing, updates the CRM',
          chooseWhen: 'Work needs judgement across tools',
          typicalBuild: '4–8 weeks',
          mostAsked: true,
        },
      ],
    },
    services: {
      eyebrow: 'Ten services in this engine',
      title: 'Pick one, or let us combine them.',
      groups: [
        {
          name: 'Agents',
          items: [
            { slug: 'ai-agent-development', does: 'Agents that qualify, book and update your systems.', firstVersion: '4–8 wks', youGet: 'A live agent + test report', mostAsked: true },
            { slug: 'voice-ai-agents', does: 'Answer and make calls in natural voice, 24/7.', firstVersion: '4–6 wks', youGet: 'Phone line + call logs' },
            { slug: 'whatsapp-ai-chatbot', does: 'Replies, qualifies and books inside WhatsApp.', firstVersion: '3–5 wks', youGet: 'Verified WhatsApp number' },
            { slug: 'multi-agent-systems', does: 'Several agents that hand work to each other.', firstVersion: '8–12 wks', youGet: 'Orchestrated system + runbook' },
          ],
        },
        {
          name: 'Knowledge & generative AI',
          items: [
            { slug: 'generative-ai-development', does: 'Custom features that write, summarise and classify.', firstVersion: '4–8 wks', youGet: 'Feature in your product' },
            { slug: 'enterprise-knowledge-rag', does: 'Ask your documents — answers with sources.', firstVersion: '4–6 wks', youGet: 'Search assistant + source links' },
          ],
        },
        {
          name: 'Workflows',
          items: [
            { slug: 'workflow-automation', does: 'Connects your tools so data moves itself.', firstVersion: '1–3 wks', youGet: 'Documented workflows' },
            { slug: 'crm-automation', does: 'Scoring, routing and follow-ups inside your CRM.', firstVersion: '2–4 wks', youGet: 'Clean pipeline + rules' },
          ],
        },
        {
          name: 'Strategy & governance',
          items: [
            { slug: 'ai-strategy-readiness', does: 'Where AI pays back first — and where it doesn’t.', firstVersion: '1–2 wks', youGet: 'Readiness report + roadmap' },
            { slug: 'ai-governance-agentops', does: 'Policies, monitoring and cost control for live AI.', firstVersion: '2–4 wks', youGet: 'Dashboard + policy pack' },
          ],
        },
      ],
    },
    results: [
      { metric: '68%', label: 'dispatch tickets resolved by the agent', client: 'Kestrel Logistics · UK', service: 'AI agent development', href: '/work/kestrel-logistics' },
      { metric: '2.1×', label: 'online bookings', client: 'Helix Health · India', service: 'WhatsApp AI chatbot', href: '/work/helix-health' },
      { metric: '41%', label: 'more viewings booked', client: 'Northpeak Realty · UAE', service: 'WhatsApp agent + CRM automation', href: '/work/northpeak-realty' },
    ],
    standards: {
      eyebrow: 'Guardrails',
      title: 'AI you can put in front of customers.',
      intro: 'Every agent passes the same four checks before it talks to a real customer.',
      items: [
        { icon: 'users', title: 'Human in the loop', text: 'Anything sensitive — price, complaints, refunds — goes to a named person, with the chat attached.' },
        { icon: 'check', title: 'Tested before launch', text: 'Hundreds of real past conversations replayed and scored before go-live.' },
        { icon: 'shield', title: 'Your data stays yours', text: 'In-region hosting, no training on your data, access logs you can audit.' },
        { icon: 'chart', title: 'Watched after launch', text: 'Quality score, cost per conversation and alerts — every week, in one dashboard.' },
      ],
    },
    path: [
      { when: 'Week 1', title: 'Readiness check', text: 'We map the work, the data and the one number. Ends with a yes, a no or a smaller first step.', signOff: 'go / no-go and the pilot scope', model: 'Fixed fee' },
      { when: 'Weeks 2–7', title: 'Pilot', text: 'One agent or workflow, live with real customers on a small slice of traffic.', signOff: 'go-live on a small slice of traffic', model: 'Fixed project' },
      { when: 'Weeks 8–12', title: 'Roll-out', text: 'All channels, team trained, dashboard and runbook handed over.', signOff: 'full launch and handover', model: 'Fixed project' },
      { when: 'Month 4+', title: 'Improve', text: 'Monthly tuning against the number. Cancel with 30 days’ notice.', signOff: 'each month’s plan', model: 'Monthly retainer' },
    ],
    faq: {
      title: 'About AI automation.',
      items: [
        { q: 'Will an AI agent replace my team?', a: 'No. It takes the repetitive first steps so your team spends time on the conversations that need a person. Every agent has a human handoff.' },
        { q: 'Which AI models do you use?', a: 'We pick the model per job — usually a leading commercial model for conversation and a smaller, cheaper one for routine steps — and we can switch later without rebuilding the agent.' },
        { q: 'What if the agent says something wrong?', a: 'It only answers from your approved content, hands anything sensitive to a person and is tested on real past conversations before launch. We review its answers every week and fix what it gets wrong.' },
        { q: 'How do you charge for AI usage?', a: 'Model and messaging costs are passed through at cost with a monthly cap you set, so there are no surprises. Our build and support fees are agreed in writing before we start.' },
      ],
    },
    heroLayout: 'split',
    signature: {
      kind: 'workflow',
      eyebrow: 'How an agent works',
      title: 'One enquiry, start to finish.',
      intro: 'A real estate example. The agent does the repetitive steps; a person makes the calls that need judgement.',
      example: 'Property enquiry on WhatsApp · real estate · UAE',
      steps: [
        { actor: 'Customer', title: 'Asks on WhatsApp', text: '“Is the 2-bed in Marina still available?” at 11:40 pm.' },
        { actor: 'Agent', title: 'Answers and qualifies', text: 'Checks the listing, asks budget, move-in date and finance.' },
        { actor: 'Agent', title: 'Books a viewing', text: 'Offers three free slots from the broker’s calendar.' },
        { actor: 'Your team', title: 'Takes over on price', text: 'Any offer or discount goes to a named broker, chat attached.', checkpoint: true },
        { actor: 'System', title: 'CRM updated', text: 'Lead, score, viewing and transcript saved — nobody re-types it.' },
      ],
      before: { value: '2 h a day', label: 'broker time on first replies' },
      after: { value: '15 min', label: 'reviewing what the agent did' },
    },
    cta: {
      title: 'Which work should a machine do for you?',
      intro: 'Bring one process. We will tell you in 15 minutes whether AI, a simple workflow or nothing at all is the right answer.',
    },
  },

  build: {
    label: 'Engine 01 — Build · Web & software',
    title: 'Software your customers actually use.',
    intro:
      'From a fast website to a full SaaS product — designed, built, tested and handed over with the code. Ten services, one team, measured against one number.',
    heroImage: {
      src: '/images/engines/build.jpg',
      alt: 'A small team working together at laptops in a bright office',
      width: 1800,
      height: 1200,
    },
    secondaryCta: { label: 'Get a free website review', href: '/contact?topic=website-review' },
    stats: [
      { value: '120+', label: 'products shipped' },
      { value: '6–12 wks', label: 'typical first release' },
      { value: '100%', label: 'code handed over' },
    ],
    shortAnswer: {
      question: 'What does a web and software development partner build?',
      answer:
        'We design and build websites, web apps, mobile apps and custom software — from a fast marketing site to a full SaaS product or an ERP your team uses every day. You own the code from day one, and a first version usually goes live in 4–16 weeks, depending on scope.',
      facts: [
        { label: 'Services', value: '10 in this engine' },
        { label: 'First version', value: '4–16 weeks' },
        { label: 'Ownership', value: 'Your code · your accounts · full docs' },
      ],
    },
    compare: {
      title: 'Website, web app or custom software?',
      intro: 'Build only what you need. We start with the smallest thing that moves your number.',
      options: [
        {
          name: 'Website',
          title: 'Wins trust and leads',
          text: 'A fast, findable site your team can edit without a developer.',
          example: 'Service pages, case studies and a form that lands in your CRM',
          chooseWhen: 'People need to find, trust and contact you',
          typicalBuild: '4–8 weeks',
          mostAsked: true,
        },
        {
          name: 'Web app',
          title: 'Customers log in and do things',
          text: 'Portals, dashboards and booking tools your customers use.',
          example: 'A client portal to upload documents and track progress',
          chooseWhen: 'Customers need accounts, data or self-service',
          typicalBuild: '8–14 weeks',
        },
        {
          name: 'Custom software',
          title: 'Runs your operations',
          text: 'Internal systems built around how your business actually works.',
          example: 'Quotes, orders and stock in one system instead of five sheets',
          chooseWhen: 'Off-the-shelf tools no longer fit',
          typicalBuild: '10–16 weeks',
        },
      ],
    },
    services: {
      eyebrow: 'Ten services in this engine',
      title: 'Pick one, or let us combine them.',
      groups: [
        {
          name: 'Websites & commerce',
          items: [
            { slug: 'website-development', does: 'Fast, findable sites your team can edit.', firstVersion: '4–8 wks', youGet: 'Live site + CMS training', mostAsked: true },
            { slug: 'ecommerce-development', does: 'Stores on Shopify or WooCommerce that sell.', firstVersion: '6–10 wks', youGet: 'Live store + payments' },
          ],
        },
        {
          name: 'Apps & products',
          items: [
            { slug: 'web-application-development', does: 'Portals, dashboards and booking tools.', firstVersion: '8–14 wks', youGet: 'Live app + admin panel' },
            { slug: 'mobile-app-development', does: 'iOS and Android apps from one codebase.', firstVersion: '10–16 wks', youGet: 'App in both stores' },
            { slug: 'saas-product-development', does: 'From first version to a product people pay for.', firstVersion: '10–16 wks', youGet: 'Live product + billing' },
          ],
        },
        {
          name: 'Business systems',
          items: [
            { slug: 'custom-software-development', does: 'Internal tools built around your process.', firstVersion: '10–16 wks', youGet: 'Working system + docs' },
            { slug: 'erp-crm-solutions', does: 'Set up, extend or connect your ERP and CRM.', firstVersion: '6–12 wks', youGet: 'Configured system + training' },
            { slug: 'legacy-modernization', does: 'Move old systems to a modern stack, safely.', firstVersion: '8–16 wks', youGet: 'Migrated system + rollback plan' },
          ],
        },
        {
          name: 'Design & quality',
          items: [
            { slug: 'ui-ux-design', does: 'Research, flows and screens people understand.', firstVersion: '2–6 wks', youGet: 'Tested prototype + design system' },
            { slug: 'qa-testing', does: 'Manual and automated tests before every release.', firstVersion: '1–3 wks', youGet: 'Test suite + bug report' },
          ],
        },
      ],
    },
    results: [
      { metric: '78%', label: 'faster client onboarding (9 → 2 days)', client: 'Meridian Capital · UK', service: 'Custom software development', href: '/work/meridian-capital' },
      { metric: '3.4×', label: 'more listing visits in 60 days', client: 'Northpeak Realty · UAE', service: 'Website development', href: '/work/northpeak-realty' },
      { metric: '11 wks', label: 'from idea to paying customers', client: 'Kairo Labs · UK', service: 'SaaS product development', href: '/work' /* LAUNCH CHECK: no kairo-labs case page yet */ },
    ],
    standards: {
      eyebrow: 'Quality standard',
      title: 'Code you can keep.',
      intro: 'Every release meets the same four standards before it reaches your customers.',
      items: [
        { icon: 'code', title: 'Reviewed and tested', text: 'Every change is code-reviewed and covered by automated tests before it ships.' },
        { icon: 'gauge', title: 'Fast by default', text: 'Pages meet Core Web Vitals and accessibility checks (WCAG 2.2 AA) at launch.' },
        { icon: 'shield', title: 'You own everything', text: 'Code, IP, domains and every account are in your name from day one.' },
        { icon: 'handover', title: 'Handed over cleanly', text: 'Docs, a runbook and a walkthrough, so your team or anyone else can take over.' },
      ],
    },
    path: [
      { when: 'Weeks 1–2', title: 'Discovery & design', text: 'We map users, content and the one number. Ends with clickable screens you can test.', signOff: 'the design and the build scope', model: 'Fixed fee' },
      { when: 'Weeks 3–8', title: 'Build', text: 'Weekly demos on a staging link. You see working software, not slide decks.', signOff: 'each weekly demo', model: 'Fixed project' },
      { when: 'Weeks 9–12', title: 'Launch', text: 'Tested, fast and live — team trained, code and docs handed over.', signOff: 'launch and handover', model: 'Fixed project' },
      { when: 'Month 4+', title: 'Improve', text: 'Monthly releases against the number. Cancel with 30 days’ notice.', signOff: 'each month’s plan', model: 'Monthly retainer' },
    ],
    faq: {
      title: 'About building with us.',
      items: [
        { q: 'Who owns the code?', a: 'You do — the code, IP, domains and every account are in your name from day one, and we hand over full documentation at the end.' },
        { q: 'Which technology do you use?', a: 'We pick proven, widely used tools — usually Next.js, React Native and a headless CMS — so any good team can maintain the result after us.' },
        { q: 'Can you work on our existing website or app?', a: 'Yes. We start with a short code and performance review, then fix, extend or rebuild — whichever is cheaper over three years.' },
        { q: 'What happens after launch?', a: 'You can take it in-house with our docs and a handover call, or keep us on a monthly retainer for updates, security patches and new features.' },
      ],
    },
    heroLayout: 'band',
    signature: {
      kind: 'stack',
      eyebrow: 'How we build',
      title: 'A stack any good team can keep.',
      intro: 'Proven, widely used tools — chosen per project, never to lock you in. This is our usual starting point.',
      layers: [
        { name: 'Front end', items: ['Next.js', 'React', 'React Native', 'Tailwind CSS'], why: 'Fast pages, one skill set for web and mobile.' },
        { name: 'Content & commerce', items: ['Payload CMS', 'Shopify', 'WooCommerce'], why: 'Your team edits content without a developer.' },
        { name: 'Back end & data', items: ['Node.js', 'PostgreSQL', 'REST & GraphQL APIs'], why: 'Boring, reliable and easy to hire for.' },
        { name: 'Quality & delivery', items: ['Automated tests', 'CI/CD', 'Error monitoring'], why: 'Every change tested and shipped safely.' },
      ],
      handover: ['Source code in your repository', 'Admin and cloud accounts in your name', 'Architecture and API docs', 'Runbook and a recorded walkthrough'],
    },
    cta: {
      title: 'What should your software do next?',
      intro: 'Bring one idea or one problem. We will tell you in 15 minutes what to build first — and what to skip.',
    },
  },

  grow: {
    label: 'Engine 02 — Grow · Marketing',
    title: 'Qualified buyers, not just traffic.',
    intro:
      'Paid, organic and AI search working as one plan — measured against pipeline, not impressions. Eight services, one team, measured against one number.',
    heroImage: {
      src: '/images/engines/grow.jpg',
      alt: 'Tablet showing marketing analytics charts next to a coffee cup',
      width: 2400,
      height: 1602,
    },
    secondaryCta: { label: 'Get a free funnel audit', href: '/contact?topic=funnel-audit' },
    stats: [
      { value: '$4.8M', label: 'pipeline influenced last year' },
      { value: '60–90 days', label: 'to clear movement' },
      { value: '1', label: 'number we report against' },
    ],
    shortAnswer: {
      question: 'What does a growth marketing partner do?',
      answer:
        'We plan and run search, ads, content and conversion work as one plan that brings qualified buyers, not just visits. That includes GEO, so your brand shows up in AI answers. Paid campaigns can produce leads within weeks; search usually shows clear movement in 60–90 days.',
      facts: [
        { label: 'Services', value: '8 in this engine' },
        { label: 'First results', value: 'Ads in weeks · search in 60–90 days' },
        { label: 'Reporting', value: 'Pipeline and cost per qualified lead' },
      ],
    },
    compare: {
      title: 'SEO, ads or GEO?',
      intro: 'Not every business needs all three. We start with the channel closest to a sale.',
      options: [
        {
          name: 'Search engine optimisation',
          title: 'Compounds over time',
          text: 'Ranks the pages buyers already search for.',
          example: '“Clinic software Dubai” — page one and a demo request',
          chooseWhen: 'Buyers search for what you sell',
          typicalBuild: '60–90 days to movement',
        },
        {
          name: 'Paid ads',
          title: 'Leads this month',
          text: 'Google and Meta campaigns tied to pipeline, not clicks.',
          example: 'A lead form that books a call in under a minute',
          chooseWhen: 'You need leads now and know your margins',
          typicalBuild: '2–4 weeks to launch',
          mostAsked: true,
        },
        {
          name: 'GEO / AI search',
          title: 'Cited by AI answers',
          text: 'Makes your brand the answer in ChatGPT, Gemini and AI results.',
          example: '“Best export CRM partner in the UK” — you are named',
          chooseWhen: 'Buyers ask AI before they search',
          typicalBuild: '6–10 weeks',
        },
      ],
    },
    services: {
      eyebrow: 'Eight services in this engine',
      title: 'Pick one, or let us combine them.',
      groups: [
        {
          name: 'Paid',
          items: [
            { slug: 'performance-marketing', does: 'One paid plan across channels, tied to pipeline.', firstVersion: '2–4 wks', youGet: 'Live campaigns + dashboard', mostAsked: true },
            { slug: 'google-meta-ads', does: 'Search, shopping and social ads that convert.', firstVersion: '2–3 wks', youGet: 'Campaigns + tracking set up' },
          ],
        },
        {
          name: 'Search',
          items: [
            { slug: 'seo', does: 'Technical fixes, pages and links that rank.', firstVersion: '4–6 wks', youGet: 'Audit + 90-day plan' },
            { slug: 'geo-ai-search', does: 'Get named in AI answers and AI search results.', firstVersion: '6–10 wks', youGet: 'AI visibility report + fixes' },
          ],
        },
        {
          name: 'Content & social',
          items: [
            { slug: 'content-marketing', does: 'Guides and case studies buyers actually read.', firstVersion: '3–5 wks', youGet: 'Content plan + first pieces' },
            { slug: 'social-media-marketing', does: 'Organic social that supports sales.', firstVersion: '2–4 wks', youGet: 'Calendar + first month live' },
          ],
        },
        {
          name: 'Conversion & retention',
          items: [
            { slug: 'conversion-optimisation', does: 'Tests that turn more visits into enquiries.', firstVersion: '3–6 wks', youGet: 'Test results + winning pages' },
            { slug: 'email-whatsapp-marketing', does: 'Follow-ups and campaigns that bring buyers back.', firstVersion: '2–4 wks', youGet: 'Live flows + templates' },
          ],
        },
      ],
    },
    results: [
      { metric: '3.2×', label: 'return on ad spend', client: 'Lumora Skincare · UAE', service: 'Google & Meta ads', href: '/work/lumora-skincare' },
      { metric: '$1.2M', label: 'pipeline in 6 months', client: 'Atlas Export · Italy', service: 'Performance marketing', href: '/work' /* LAUNCH CHECK: no atlas-export case page yet */ },
      { metric: '2.6×', label: 'organic demo requests', client: 'Orbitly · UK', service: 'SEO + GEO / AI search', href: '/work' /* LAUNCH CHECK: no orbitly case page yet */ },
    ],
    standards: {
      eyebrow: 'Quality standard',
      title: 'Marketing you can measure.',
      intro: 'Every plan meets the same four standards before we spend a rupee, dirham or pound of yours.',
      items: [
        { icon: 'target', title: 'Tracked to pipeline', text: 'Every lead is traced from first click to CRM stage, so we report revenue, not likes.' },
        { icon: 'shield', title: 'Brand-safe', text: 'Placements, claims and AI-written copy are checked against your brand and ad rules.' },
        { icon: 'users', title: 'Your accounts, your data', text: 'Ad, analytics and search accounts stay in your name, with full access at all times.' },
        { icon: 'chart', title: 'Reported every week', text: 'Spend, cost per qualified lead and pipeline in one dashboard — every week.' },
      ],
    },
    path: [
      { when: 'Weeks 1–2', title: 'Funnel audit', text: 'We check tracking, pages, spend and the one number. Ends with a plan or a reason not to spend.', signOff: 'the plan and the first budget', model: 'Fixed fee' },
      { when: 'Weeks 3–6', title: 'Launch', text: 'Tracking fixed, first campaigns and pages live on a capped budget.', signOff: 'each campaign before it goes live', model: 'Fixed project' },
      { when: 'Weeks 7–12', title: 'Scale what works', text: 'Budget moves to what produces qualified leads; the rest is switched off.', signOff: 'each budget change', model: 'Monthly retainer' },
      { when: 'Month 4+', title: 'Improve', text: 'Monthly plan and report against pipeline. Cancel with 30 days’ notice.', signOff: 'each month’s plan', model: 'Monthly retainer' },
    ],
    faq: {
      title: 'About growth marketing.',
      items: [
        { q: 'How soon will we see results?', a: 'Paid campaigns usually bring leads within a few weeks. Search and GEO show clear movement in 60 to 90 days. We agree the number to watch on day one.' },
        { q: 'Do you need a minimum ad budget?', a: 'No fixed minimum. We size the budget to your margins and the number you want to move, and you approve every change.' },
        { q: 'What is GEO?', a: 'Generative engine optimisation helps your brand appear in answers from ChatGPT, Gemini and Google’s AI results — a growing source of qualified visits.' },
        { q: 'Who owns the ad accounts and data?', a: 'You do. Every ad, analytics and search account is created in your name, and you keep full access if we stop working together.' },
      ],
    },
    heroLayout: 'portrait',
    signature: {
      kind: 'report',
      eyebrow: 'What you get every month',
      title: 'A report built around pipeline.',
      intro: 'One page, every month. It starts with money, not clicks — and says what we will change next.',
      period: 'Sample monthly report · illustrative figures',
      kpis: [
        { label: 'Qualified leads', value: '184', delta: '+32% vs last month' },
        { label: 'Cost per qualified lead', value: '₹2,140', delta: '−18% vs last month' },
        { label: 'Pipeline created', value: '₹1.9 Cr', delta: '+24% vs last month' },
      ],
      channels: [
        { name: 'Google Ads', leads: 72 },
        { name: 'Organic search', leads: 51 },
        { name: 'Meta Ads', leads: 38 },
        { name: 'AI search (GEO)', leads: 23 },
      ],
      notes: [
        { title: 'Pipeline, not clicks', text: 'Every lead is traced from first click to CRM stage.' },
        { title: 'Spend follows results', text: 'Budget moves to the channels that produce qualified leads.' },
        { title: 'Next month’s plan', text: 'Three changes we will make, agreed with you before we spend.' },
      ],
    },
    cta: {
      title: 'Where should your next buyer come from?',
      intro: 'Bring your numbers. We will tell you in 15 minutes which channel to fix first — and which to switch off.',
    },
  },

  scale: {
    label: 'Engine 04 — Scale · Cloud & data',
    title: 'Systems that hold up on your busiest day.',
    intro:
      'Cloud, data and security engineered for uptime, cost control and audits you can pass. Eight services, one team, measured against one number.',
    heroImage: {
      src: '/images/engines/scale.jpg',
      alt: 'Desk with two monitors showing monitoring dashboards and charts',
      width: 1800,
      height: 1202,
    },
    secondaryCta: { label: 'Get a cloud cost check', href: '/contact?topic=cloud-cost-check' },
    stats: [
      { value: '99.95%', label: 'average uptime we run' },
      { value: '30%', label: 'typical cloud bill cut' },
      { value: '24/7', label: 'monitoring and alerts' },
    ],
    shortAnswer: {
      question: 'What does a cloud and data engineering partner do?',
      answer:
        'We move, run and secure the systems your business depends on — cloud hosting, deployments, data pipelines, dashboards and integrations — so they stay up on your busiest day and cost less each month. Most first projects, such as a cloud move or a data platform, take 3–10 weeks.',
      facts: [
        { label: 'Services', value: '8 in this engine' },
        { label: 'First project', value: '3–10 weeks' },
        { label: 'Standards', value: 'Monitored 24/7 · audit-ready' },
      ],
    },
    compare: {
      title: 'Cloud move, DevOps or data platform?',
      intro: 'Fix the thing that breaks or costs most first. The rest can wait.',
      options: [
        {
          name: 'Cloud move',
          title: 'Off old servers',
          text: 'Moves your apps to AWS, Azure or Google Cloud, safely.',
          example: 'A booking system moved with zero downtime on launch day',
          chooseWhen: 'Servers are old, slow or expensive',
          typicalBuild: '4–8 weeks',
          mostAsked: true,
        },
        {
          name: 'DevOps',
          title: 'Ship without fear',
          text: 'Automated builds, tests and deploys with instant rollback.',
          example: 'Releases go from a monthly weekend job to a daily button',
          chooseWhen: 'Releases are slow, manual or risky',
          typicalBuild: '3–6 weeks',
        },
        {
          name: 'Data platform',
          title: 'One version of the truth',
          text: 'Pipelines and dashboards that pull every system together.',
          example: 'Sales, stock and finance in one dashboard every morning',
          chooseWhen: 'Reports take days or numbers disagree',
          typicalBuild: '6–10 weeks',
        },
      ],
    },
    services: {
      eyebrow: 'Eight services in this engine',
      title: 'Pick one, or let us combine them.',
      groups: [
        {
          name: 'Cloud',
          items: [
            { slug: 'cloud-engineering-migration', does: 'Move to AWS, Azure or Google Cloud, safely.', firstVersion: '4–8 wks', youGet: 'Migrated apps + cost plan', mostAsked: true },
            { slug: 'devops-ci-cd', does: 'Automated builds, tests and deploys.', firstVersion: '3–6 wks', youGet: 'Pipelines + rollback' },
            { slug: 'managed-cloud-support', does: 'We run it for you, with 24/7 monitoring.', firstVersion: '2–3 wks', youGet: 'Monitoring + on-call' },
            { slug: 'hosting-maintenance', does: 'Hosting, updates and backups for sites and apps.', firstVersion: '1–2 wks', youGet: 'Managed hosting + backups' },
          ],
        },
        {
          name: 'Data',
          items: [
            { slug: 'data-engineering', does: 'Pipelines that pull every system together.', firstVersion: '6–10 wks', youGet: 'Data warehouse + pipelines' },
            { slug: 'bi-analytics-dashboards', does: 'Dashboards leaders actually open.', firstVersion: '3–6 wks', youGet: 'Live dashboards + definitions' },
          ],
        },
        {
          name: 'Integration & security',
          items: [
            { slug: 'api-systems-integration', does: 'Connect apps, partners and payment systems.', firstVersion: '3–6 wks', youGet: 'Documented APIs' },
            { slug: 'security-compliance', does: 'Hardening, access control and audit evidence.', firstVersion: '4–8 wks', youGet: 'Security report + fixes' },
          ],
        },
      ],
    },
    results: [
      { metric: '99.98%', label: 'uptime in exam week', client: 'Brightside Academy · India', service: 'Managed cloud & support', href: '/work/brightside-academy' },
      { metric: '−38%', label: 'monthly cloud bill', client: 'Haven Clinics · India', service: 'Cloud engineering & migration', href: '/work' /* LAUNCH CHECK: no haven-clinics case page yet */ },
      { metric: '18×', label: 'faster daily report (6 h → 20 min)', client: 'Kestrel Logistics · UK', service: 'Data engineering', href: '/work/kestrel-logistics' },
    ],
    standards: {
      eyebrow: 'Quality standard',
      title: 'Infrastructure you can audit.',
      intro: 'Every system we run meets the same four standards, from day one.',
      items: [
        { icon: 'gauge', title: 'Watched 24/7', text: 'Uptime, errors and cost alerts go to a named engineer, day and night.' },
        { icon: 'shield', title: 'Secure by default', text: 'Least-privilege access, encrypted data and patching on a fixed schedule.' },
        { icon: 'chart', title: 'Cost under control', text: 'Budgets, alerts and a monthly cost review — no surprise bills.' },
        { icon: 'check', title: 'Recoverable', text: 'Backups tested every quarter, with a written recovery plan.' },
      ],
    },
    path: [
      { when: 'Week 1', title: 'Health check', text: 'We review uptime, cost, security and the one number. Ends with a ranked list of fixes.', signOff: 'the fix list and the first project', model: 'Fixed fee' },
      { when: 'Weeks 2–6', title: 'First fix', text: 'The riskiest or most expensive problem fixed first, with no downtime.', signOff: 'the change plan and go-live', model: 'Fixed project' },
      { when: 'Weeks 7–12', title: 'Harden', text: 'Monitoring, backups, access and runbooks in place and tested.', signOff: 'the recovery test', model: 'Fixed project' },
      { when: 'Month 4+', title: 'Run & improve', text: '24/7 monitoring and a monthly cost review. Cancel with 30 days’ notice.', signOff: 'each month’s report', model: 'Monthly retainer' },
    ],
    faq: {
      title: 'About cloud and data.',
      items: [
        { q: 'Which clouds do you work with?', a: 'AWS, Microsoft Azure and Google Cloud. We recommend one based on your apps, team and data rules — not on partner incentives.' },
        { q: 'Will a cloud move cause downtime?', a: 'We plan moves to avoid it: a rehearsal first, then a switch-over in a quiet window with a tested way back.' },
        { q: 'Where is our data stored?', a: 'In the region you choose — India, the UAE or the UK — to match your customers and local data rules.' },
        { q: 'Can you cut our cloud bill?', a: 'Usually. Most clients save 20–40% by right-sizing, reserving capacity and switching off what nobody uses. We show the saving before we change anything.' },
      ],
    },
    heroLayout: 'fullBleed',
    signature: {
      kind: 'reliability',
      eyebrow: 'Reliability and cost',
      title: 'Up on the busy day. Cheaper on the quiet one.',
      intro: 'What a typical first project changes, and how we move without putting your business at risk.',
      metrics: [
        { value: '99.95%', label: 'uptime target (SLO)', note: 'Alerts go to a named engineer' },
        { value: '3×', label: 'normal traffic, load-tested', note: 'Before every big launch' },
        { value: '< 15 min', label: 'to roll back a bad release', note: 'Rehearsed every quarter' },
      ],
      cost: { before: '₹4.1L', after: '₹2.6L', label: 'Monthly cloud bill, before and after' },
      stages: [
        { title: 'Assess', text: 'Map systems, traffic, cost and risks.', rollback: 'Nothing changes yet' },
        { title: 'Rehearse', text: 'The full move tested on a copy of production.', rollback: 'Throw the copy away' },
        { title: 'Switch', text: 'Cut over in a quiet window, watched live.', rollback: 'Switch back in minutes' },
        { title: 'Verify', text: 'Uptime, speed and cost checked for two weeks.', rollback: 'Old setup kept until you sign off' },
      ],
    },
    cta: {
      title: 'What breaks on your busiest day?',
      intro: 'Bring one system. We will tell you in 15 minutes what to fix first — and what it should cost to run.',
    },
  },
}
