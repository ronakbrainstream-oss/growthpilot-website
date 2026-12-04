/**
 * The 36 services, grouped by engine — seed and fallback for the CMS (admin → Content → Services). Pages, menus and the
 * sitemap read the live list through lib/services.ts. Figma dev note: lists must match the mega menu exactly.
 * Service detail URL: /services/{engine}/{slug} · Engine hub: /services/{engine}
 */
export type EngineKey = 'build' | 'grow' | 'automate' | 'scale'

export type Service = { name: string; slug: string; /** "Trending" tag in the menu and on the page. */ trending?: boolean }

export type Engine = {
  key: EngineKey
  num: string
  name: string
  /** One line used on jump cards and menus. */
  summary: string
  services: Service[]
}

export const engines: Engine[] = [
  {
    key: 'build',
    num: '01',
    name: 'Build',
    summary: 'Websites, apps and software your customers use',
    services: [
      { name: 'Website development', slug: 'website-development' },
      { name: 'Web application development', slug: 'web-application-development' },
      { name: 'Mobile app development', slug: 'mobile-app-development' },
      { name: 'Custom software development', slug: 'custom-software-development' },
      { name: 'SaaS product development', slug: 'saas-product-development' },
      { name: 'E-commerce (Shopify, Woo)', slug: 'ecommerce-development' },
      { name: 'ERP & CRM solutions', slug: 'erp-crm-solutions' },
      { name: 'Legacy modernization', slug: 'legacy-modernization' },
      { name: 'UI/UX design', slug: 'ui-ux-design' },
      { name: 'QA & testing', slug: 'qa-testing' },
    ],
  },
  {
    key: 'grow',
    num: '02',
    name: 'Grow',
    summary: 'Ads, SEO and content that bring qualified buyers',
    services: [
      { name: 'Performance marketing', slug: 'performance-marketing' },
      { name: 'Google & Meta ads', slug: 'google-meta-ads' },
      { name: 'Search engine optimisation', slug: 'seo' },
      { name: 'GEO / AI search', slug: 'geo-ai-search' },
      { name: 'Content marketing', slug: 'content-marketing' },
      { name: 'Social media marketing', slug: 'social-media-marketing' },
      { name: 'Conversion optimisation', slug: 'conversion-optimisation' },
      { name: 'Email & WhatsApp marketing', slug: 'email-whatsapp-marketing' },
    ],
  },
  {
    key: 'automate',
    num: '03',
    name: 'Automate',
    summary: 'AI agents and workflows that do the repetitive work',
    services: [
      { name: 'AI agent development', slug: 'ai-agent-development' },
      { name: 'Voice AI agents', slug: 'voice-ai-agents' },
      { name: 'WhatsApp AI chatbot', slug: 'whatsapp-ai-chatbot' },
      { name: 'Generative AI development', slug: 'generative-ai-development' },
      { name: 'Enterprise knowledge (RAG)', slug: 'enterprise-knowledge-rag' },
      { name: 'Multi-agent systems', slug: 'multi-agent-systems' },
      { name: 'Workflow automation (n8n, Make)', slug: 'workflow-automation' },
      { name: 'CRM automation', slug: 'crm-automation' },
      { name: 'AI strategy & readiness', slug: 'ai-strategy-readiness' },
      { name: 'AI governance & AgentOps', slug: 'ai-governance-agentops' },
    ],
  },
  {
    key: 'scale',
    num: '04',
    name: 'Scale',
    summary: 'Cloud, data and security that hold it all up',
    services: [
      { name: 'Cloud engineering & migration', slug: 'cloud-engineering-migration' },
      { name: 'DevOps & CI/CD', slug: 'devops-ci-cd' },
      { name: 'Data engineering', slug: 'data-engineering' },
      { name: 'BI & analytics dashboards', slug: 'bi-analytics-dashboards' },
      { name: 'API & systems integration', slug: 'api-systems-integration' },
      { name: 'Security & compliance', slug: 'security-compliance' },
      { name: 'Managed cloud & support', slug: 'managed-cloud-support' },
      { name: 'Hosting & maintenance', slug: 'hosting-maintenance' },
    ],
  },
]

export const engineHref = (key: EngineKey) => `/services/${key}`
export const serviceHref = (key: EngineKey, slug: string) => `/services/${key}/${slug}`
