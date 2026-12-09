import { caseHref } from '@/content/work'
import { industries, industryHref } from '@/content/industries'
import { articleHref } from '@/content/insights'
import { getArticles, getCases } from '@/lib/content'
import { engineHref, serviceHref } from '@/content/service-catalogue'
import { getCatalogue } from '@/lib/services'
import { solutionHref, solutions } from '@/content/solutions'
import { getFactSheet } from '@/lib/cms'
import { absoluteUrl } from '@/lib/site'

/**
 * /llms.txt (llmstxt.org): a plain Markdown map of the site for AI assistants and answer engines — who we are,
 * then every key page with a one-line summary. Built from the same content files as the pages and the sitemap.
 */
export async function GET() {
  const [facts, articles, cases, engines] = await Promise.all([getFactSheet(), getArticles(), getCases(), getCatalogue()])
  const link = (label: string, path: string, note?: string) => `- [${label}](${absoluteUrl(path)})${note ? `: ${note}` : ''}`
  const body = [
    `# ${facts.name}`,
    '',
    `> ${facts.description}`,
    '',
    'One senior team across four engines: Build (websites, apps and software), Grow (ads, SEO and content), Automate (AI agents and workflows) and Scale (cloud, data and security). Offices and clients in India, the UAE and the UK.',
    '',
    '## Company',
    link('About us', '/about', 'team, story, offices and how we work'),
    link('Contact', '/contact', `talk to a senior lead; email ${facts.email}`),
    link('Dedicated teams', '/dedicated-teams', 'vetted engineers who work only on your product'),
    link('Careers', '/careers', 'open roles and how we hire'),
    '',
    '## Services',
    link('All services', '/services', '36 services in four engines'),
    ...engines.flatMap((e) => [
      link(e.name, engineHref(e.key), e.summary),
      ...e.services.map((s) => `  ${link(s.name, serviceHref(e.key, s.slug))}`),
    ]),
    '',
    '## Industries',
    link('All industries', '/industries'),
    ...industries.map((i) => link(i.name, industryHref(i.slug))),
    '',
    '## Solutions (fixed scope)',
    ...solutions.map((s) => link(s.name, solutionHref(s.slug), s.plan.title)),
    '',
    '## Case studies',
    link('All work', '/work', 'client results with the system each number came from'),
    ...cases.map((c) => link(c.client ?? 'Client under NDA', caseHref(c.slug), c.title)),
    '',
    '## Insights',
    link('All insights', '/insights'),
    ...articles.map((a) => link(a.title, articleHref(a.slug), a.excerpt)),
    '',
    '## Legal',
    link('Privacy Policy', '/privacy'),
    link('Terms of Use', '/terms'),
    link('Cookie Policy', '/cookies'),
    '',
  ].join('\n')
  return new Response(body, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  })
}
