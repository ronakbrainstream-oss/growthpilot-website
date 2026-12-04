/**
 * Keyword map — one primary search term per page, plus secondary terms, chosen from Google Trends
 * (India, UAE, UK, past 12 months, checked 4 Dec 2026). Evidence and method: docs/13-keyword-map.md.
 *
 * `title` is the page part of the <title> (the layout adds " | growthpilot.ai"; keep it ≤ 43 characters) and must
 * contain the primary term. `description` (≤ 155 characters) leads with the primary term and only states what the
 * page itself says. Pages not listed here keep the title and description from their own content.
 */
export type PageKeywords = {
  primary: string
  secondary: string[]
  title: string
  description?: string
}

export const pageKeywords: Record<string, PageKeywords> = {
  // ── Home and hubs ───────────────────────────────────────────────────────────────────────────────────────────
  '/': {
    primary: 'ai agents',
    secondary: ['website development', 'digital marketing', 'ai automation', 'google ads'],
    title: 'AI agents, websites and digital marketing | growthpilot.ai',
    description:
      'AI agents, websites and digital marketing from one senior team: website development, Google Ads, AI automation and cloud for SMEs in India, UAE and UK.',
  },
  '/dedicated-teams': {
    primary: 'hire developers',
    secondary: ['dedicated development team', 'staff augmentation', 'offshore development', 'hire ai developers'],
    title: 'Hire developers: dedicated teams in 2 days',
    description:
      'Hire developers who work only on your product: vetted engineers, managed by us, directed by you. Named profiles in 2 days, first merged PR in week one.',
  },

  // ── Engine hubs ─────────────────────────────────────────────────────────────────────────────────────────────
  '/services/build': {
    primary: 'website development',
    secondary: ['mobile app development', 'ecommerce website', 'custom software development', 'web development company'],
    title: 'Build: website and mobile app development',
    description:
      'Website development, web and mobile app development and custom software — from a fast marketing site to a full SaaS product. One senior team, fixed quote.',
  },
  '/services/grow': {
    primary: 'google ads',
    secondary: ['seo services', 'performance marketing', 'digital marketing agency', 'ai seo'],
    title: 'Grow: Google Ads, SEO and AI search',
    description:
      'Google Ads, SEO and AI search run as one plan that brings qualified buyers, not just visits. Performance marketing measured against pipeline.',
  },
  '/services/automate': {
    primary: 'ai agents',
    secondary: ['ai automation', 'n8n', 'workflow automation', 'ai chatbot'],
    title: 'Automate: AI agents, n8n and AI automation',
  },
  '/services/scale': {
    primary: 'cloud migration',
    secondary: ['devops services', 'cybersecurity services', 'aws consulting', 'data engineering'],
    title: 'Scale: cloud migration, DevOps and security',
    description:
      'Cloud migration, DevOps and security for the systems your business depends on — plus data pipelines, dashboards and integrations that stay up.',
  },

  // ── Build services ──────────────────────────────────────────────────────────────────────────────────────────
  '/services/build/website-development': {
    primary: 'website development',
    secondary: ['web development company', 'website design and development'],
    title: 'Website development services',
    description:
      'Website development for growing businesses: fast, findable sites your team can edit. One senior team, a fixed quote and a first version in 4–8 weeks.',
  },
  '/services/build/web-application-development': {
    primary: 'web application development',
    secondary: ['web app development company', 'customer portal development'],
    title: 'Web application development',
    description:
      'Web application development: portals, dashboards and booking tools built by one senior team. Fixed quote after a free call; first version in 8–14 weeks.',
  },
  '/services/build/mobile-app-development': {
    primary: 'mobile app development',
    secondary: ['mobile app development company', 'ios and android app development', 'flutter app development'],
    title: 'Mobile app development company',
    description:
      'Mobile app development for iOS and Android from one codebase. One senior team plans, builds and launches it; first version in 10–16 weeks.',
  },
  '/services/build/custom-software-development': {
    primary: 'custom software development',
    secondary: ['custom software development company', 'custom software development dubai'],
    title: 'Custom software development company',
    description:
      'Custom software development: internal tools built around your process, with full access to code and data. One senior team; first version in 10–16 weeks.',
  },
  '/services/build/saas-product-development': {
    primary: 'saas product development',
    secondary: ['saas development company', 'mvp development'],
    title: 'SaaS product development',
    description:
      'SaaS product development from first version to a product people pay for. One senior team builds, launches and scales it; first version in 10–16 weeks.',
  },
  '/services/build/ecommerce-development': {
    primary: 'ecommerce website development',
    secondary: ['shopify development', 'woocommerce development', 'ecommerce development company in dubai'],
    title: 'E-commerce website development (Shopify)',
    description:
      'E-commerce website development on Shopify or WooCommerce: stores that sell, built by one senior team. Fixed quote; first version in 6–10 weeks.',
  },
  '/services/build/erp-crm-solutions': {
    primary: 'crm software',
    secondary: ['erp software development', 'crm implementation', 'hubspot', 'zoho crm'],
    title: 'ERP and CRM software development',
    description:
      'ERP and CRM software: we set up, extend or connect the systems you already run. One senior team, a written scope and a first version in 6–12 weeks.',
  },
  '/services/build/legacy-modernization': {
    primary: 'legacy application modernization',
    secondary: ['legacy to cloud migration', 'software modernization'],
    title: 'Legacy application modernization',
    description:
      'Legacy application modernization: move old systems to a modern stack, safely and in stages. One senior team; first release in 8–16 weeks.',
  },
  '/services/build/ui-ux-design': {
    primary: 'ui ux design services',
    secondary: ['ui ux design agency', 'product design'],
    title: 'UI/UX design services',
    description:
      'UI/UX design services: research, flows and screens people understand, ready for your developers. One senior team; first designs in 2–6 weeks.',
  },
  '/services/build/qa-testing': {
    primary: 'software testing services',
    secondary: ['qa testing', 'automation testing'],
    title: 'QA and software testing services',
    description:
      'QA and software testing services: manual and automated tests before every release, so bugs reach us, not your customers. Set up in 1–3 weeks.',
  },

  // ── Grow services ───────────────────────────────────────────────────────────────────────────────────────────
  '/services/grow/performance-marketing': {
    primary: 'performance marketing',
    secondary: ['performance marketing agency', 'digital marketing agency'],
    title: 'Performance marketing agency',
    description:
      'Performance marketing: one paid plan across Google, Meta and more, tied to pipeline rather than clicks. One senior team; live in 2–4 weeks.',
  },
  '/services/grow/google-meta-ads': {
    primary: 'google ads',
    secondary: ['google ads management', 'meta ads', 'google ads agency'],
    title: 'Google Ads and Meta ads management',
    description:
      'Google Ads and Meta ads management: search, shopping and social campaigns that convert, measured against enquiries. Live in 2–3 weeks.',
  },
  '/services/grow/seo': {
    primary: 'seo services',
    secondary: ['seo agency', 'technical seo', 'best seo tool'],
    title: 'SEO services for growing businesses',
    description:
      'SEO services: technical fixes, pages and links that rank and bring qualified buyers. One senior team; first improvements live in 4–6 weeks.',
  },
  '/services/grow/geo-ai-search': {
    primary: 'ai seo',
    secondary: ['generative engine optimization', 'ai search optimization', 'answer engine optimization', 'geo'],
    title: 'AI SEO and GEO: get cited in AI search',
    description:
      'AI SEO and GEO: get your brand named in ChatGPT, Gemini and Google AI answers, alongside classic search. One senior team; first results in 6–10 weeks.',
  },
  '/services/grow/content-marketing': {
    primary: 'content marketing services',
    secondary: ['content marketing agency', 'b2b content marketing'],
    title: 'Content marketing services',
    description:
      'Content marketing services: guides and case studies buyers actually read, planned around what they search. One senior team; first pieces in 3–5 weeks.',
  },
  '/services/grow/social-media-marketing': {
    primary: 'social media marketing',
    secondary: ['social media marketing agency', 'social media management'],
    title: 'Social media marketing agency',
    description:
      'Social media marketing: organic social that supports sales, not vanity numbers. One senior team plans, posts and reports; live in 2–4 weeks.',
  },
  '/services/grow/conversion-optimisation': {
    primary: 'conversion rate optimisation',
    secondary: ['cro agency', 'landing page optimisation'],
    title: 'Conversion rate optimisation (CRO)',
    description:
      'Conversion rate optimisation: tests that turn more of your visits into enquiries and sales. One senior team; first tests live in 3–6 weeks.',
  },
  '/services/grow/email-whatsapp-marketing': {
    primary: 'whatsapp marketing',
    secondary: ['whatsapp business api', 'whatsapp automation', 'email marketing'],
    title: 'WhatsApp marketing and email automation',
    description:
      'WhatsApp marketing and email automation: follow-ups and campaigns that bring buyers back. One senior team; first flows live in 2–4 weeks.',
  },

  // ── Automate services ───────────────────────────────────────────────────────────────────────────────────────
  '/services/automate/ai-agent-development': {
    primary: 'ai agent development',
    secondary: ['ai agents', 'ai development company', 'hire ai developers'],
    title: 'AI agent development company',
    description:
      'AI agent development: agents trained on your data that reply to every lead in seconds, update your CRM and book meetings on web, WhatsApp and phone.',
  },
  '/services/automate/voice-ai-agents': {
    primary: 'ai voice agent',
    secondary: ['ai receptionist', 'ai receptionist for small business', 'voice ai'],
    title: 'AI voice agents and AI receptionists',
    description:
      'AI voice agents that answer and make calls in natural voice, 24/7 — an AI receptionist that never misses a lead. One senior team; live in 4–6 weeks.',
  },
  '/services/automate/whatsapp-ai-chatbot': {
    primary: 'whatsapp ai chatbot',
    secondary: ['whatsapp business api', 'whatsapp chatbot', 'whatsapp automation'],
    title: 'WhatsApp AI chatbot (Business API)',
    description:
      'WhatsApp AI chatbot on the official Business API: replies, qualifies and books inside WhatsApp, 24/7. One senior team; live in 3–5 weeks.',
  },
  '/services/automate/generative-ai-development': {
    primary: 'generative ai development',
    secondary: ['generative ai development company', 'llm development'],
    title: 'Generative AI development services',
    description:
      'Generative AI development: custom features that write, summarise and classify inside your product or workflow. One senior team; live in 4–8 weeks.',
  },
  '/services/automate/enterprise-knowledge-rag': {
    primary: 'rag chatbot',
    secondary: ['enterprise knowledge base ai', 'chat with your documents'],
    title: 'RAG chatbot for company knowledge',
    description:
      'RAG chatbot for company knowledge: ask your documents and get answers with sources, inside the tools your team uses. One senior team; live in 4–6 weeks.',
  },
  '/services/automate/multi-agent-systems': {
    primary: 'multi-agent ai systems',
    secondary: ['multi agent systems', 'agentic ai'],
    title: 'Multi-agent AI systems',
    description:
      'Multi-agent AI systems: several agents that hand work to each other, with a human in the loop where it matters. One senior team; live in 8–12 weeks.',
  },
  '/services/automate/workflow-automation': {
    primary: 'n8n',
    secondary: ['n8n automation', 'workflow automation', 'make automation', 'ai automation'],
    title: 'n8n workflow automation agency',
    description:
      'n8n and Make workflow automation: connect your tools so data moves itself and nobody copies it by hand. One senior team; live in 1–3 weeks.',
  },
  '/services/automate/crm-automation': {
    primary: 'crm automation',
    secondary: ['hubspot automation', 'zoho crm automation', 'crm software'],
    title: 'CRM automation and CRM integration',
    description:
      'CRM automation: lead scoring, routing and follow-ups inside the CRM you already use, such as HubSpot or Zoho. One senior team; live in 2–4 weeks.',
  },
  '/services/automate/ai-strategy-readiness': {
    primary: 'ai strategy consulting',
    secondary: ['ai readiness assessment', 'ai consulting'],
    title: 'AI strategy and readiness consulting',
    description:
      'AI strategy and readiness consulting: where AI pays back first in your business — and where it doesn’t. A written plan in 1–2 weeks.',
  },
  '/services/automate/ai-governance-agentops': {
    primary: 'ai governance',
    secondary: ['agentops', 'ai monitoring', 'responsible ai'],
    title: 'AI governance and AgentOps',
    description:
      'AI governance and AgentOps: policies, monitoring and cost control for AI that is already live. One senior team; set up in 2–4 weeks.',
  },

  // ── Scale services ──────────────────────────────────────────────────────────────────────────────────────────
  '/services/scale/cloud-engineering-migration': {
    primary: 'cloud migration',
    secondary: ['cloud migration services', 'aws consulting', 'azure migration', 'enterprise cloud migration'],
    title: 'Cloud migration services (AWS, Azure)',
    description:
      'Cloud migration services: move to AWS, Azure or Google Cloud safely, in planned stages. One senior team; first workloads moved in 4–8 weeks.',
  },
  '/services/scale/devops-ci-cd': {
    primary: 'devops services',
    secondary: ['ci cd pipeline', 'devops consulting', 'devops practices'],
    title: 'DevOps services and CI/CD',
    description:
      'DevOps services and CI/CD: automated builds, tests and deploys so releases are routine, not risky. One senior team; pipelines live in 3–6 weeks.',
  },
  '/services/scale/data-engineering': {
    primary: 'data engineering services',
    secondary: ['data pipeline', 'data warehouse'],
    title: 'Data engineering services',
    description:
      'Data engineering services: pipelines that pull every system into one trusted place for reports and AI. One senior team; first pipelines in 6–10 weeks.',
  },
  '/services/scale/bi-analytics-dashboards': {
    primary: 'bi dashboards',
    secondary: ['power bi dashboards', 'business intelligence services'],
    title: 'BI and analytics dashboards',
    description:
      'BI and analytics dashboards leaders actually open, built on numbers your team trusts. One senior team; first dashboards in 3–6 weeks.',
  },
  '/services/scale/api-systems-integration': {
    primary: 'api integration services',
    secondary: ['systems integration', 'payment gateway integration'],
    title: 'API and systems integration services',
    description:
      'API and systems integration services: connect your apps, partners and payment systems so data flows both ways. One senior team; live in 3–6 weeks.',
  },
  '/services/scale/security-compliance': {
    primary: 'cybersecurity services',
    secondary: ['security compliance', 'iso 27001', 'soc 2'],
    title: 'Cybersecurity and compliance services',
    description:
      'Cybersecurity and compliance services: hardening, access control and the audit evidence your customers ask for. One senior team; first fixes in 4–8 weeks.',
  },
  '/services/scale/managed-cloud-support': {
    primary: 'managed cloud services',
    secondary: ['cloud support', '24/7 monitoring'],
    title: 'Managed cloud services and support',
    description:
      'Managed cloud services: we run your cloud for you, with 24/7 monitoring and alerts. Live support in 2–3 weeks.',
  },
  '/services/scale/hosting-maintenance': {
    primary: 'website maintenance services',
    secondary: ['website hosting', 'app maintenance'],
    title: 'Website hosting and maintenance',
    description:
      'Website hosting and maintenance: hosting, updates and backups for your sites and apps, handled by one senior team. Set up in 1–2 weeks.',
  },

  // ── Solutions ───────────────────────────────────────────────────────────────────────────────────────────────
  '/solutions/real-estate-lead-bot': {
    primary: 'real estate lead generation',
    secondary: ['real estate chatbot', 'real estate crm', 'property lead management'],
    title: 'Real estate lead generation bot — 6 weeks',
    description:
      'Real estate lead generation on WhatsApp: a bot that replies to portal and ad leads, qualifies budget and area, and books viewings. Live in 6 weeks.',
  },
  '/solutions/clinic-booking-assistant': {
    primary: 'clinic appointment booking',
    secondary: ['appointment booking system', 'clinic management software', 'whatsapp appointment booking'],
    title: 'Clinic appointment booking on WhatsApp',
    description:
      'Clinic appointment booking on WhatsApp: shows live slots, books into your calendar, sends reminders and handles reschedules. Ready-made, live in 4 weeks.',
  },
  '/solutions/order-tracking-assistant': {
    primary: 'whatsapp order tracking',
    secondary: ['ecommerce chatbot', 'ai chatbot for ecommerce', 'order status chatbot'],
    title: 'WhatsApp order tracking for e-commerce',
    description:
      'WhatsApp order tracking: answers order status from live courier data, starts returns and hands tricky cases to your team. Live in 4 weeks.',
  },
  '/solutions/b2b-export-lead-engine': {
    primary: 'b2b lead generation',
    secondary: ['export lead generation', 'b2b export leads'],
    title: 'B2B export lead generation engine',
    description:
      'B2B lead generation for exporters: finds buyers in your target markets, warms them up in their language and books sales calls. Live in 6 weeks.',
  },
  '/solutions/claims-automation-agent': {
    primary: 'insurance claims automation',
    secondary: ['claims processing automation', 'ai claims agent'],
    title: 'Insurance claims automation agent',
    description:
      'Insurance claims automation: an AI agent that collects claim documents on chat, checks them against your rules and routes each claim. Live in 8 weeks.',
  },
}
