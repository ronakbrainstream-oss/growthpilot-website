# 08 — Content model (Payload CMS)

Every template is driven by CMS data. Shared SEO fields on every collection: `seoTitle` (≤60), `metaDescription` (≤155), `ogImage`, `canonical`, `noindex`, `shortAnswer` (40–60 words), `faqs[]`, `updatedAt`, `reviewedBy`.

## Collections
| Collection | Key fields | Template |
|---|---|---|
| **Engines** (`engines`, built ✅ — admin **Content → Service areas**; today: key (fixed), summary, eyebrow, H1, intro, hero photo + layout, second button, stats, short answer, compare options, service table (groups → rows linked to Services), signature section (one block: workflow · stack · report · reliability), results, standards, first 90 days, FAQ, CTA, seoTitle, metaDescription. Area numbers and names stay in code — they are the URLs and the design. Planned below.) | name, promise, intro, heroImage, stats[3], comparison[3], guardrails[4], path90[4], faqs | Engine hub |
| **Services** (`services`, built ✅ — admin **Content → Services**; today: slug, area, menu order, trending, isDummy, name, category, H1, intro, hero photo, second button, stats, quick answer (+3 facts), deliverables, use cases × 6 industries, tools, process (+ optional example chat), results offer, reviews heading, cost drivers + note, fit, FAQ, related (combo, services linked by id, guides), seoTitle, metaDescription. Planned below.) | engine →, name, slug, quickAnswer, deliverables[], useCases[], process[] (who · how long · you get · **you sign off**), fitCheck (good[3], notFit[3]+alternative), faqs, related → | Service detail |
| **Industries** (10) | name, segments, whatWeBuild[3], result → case, starterOffer, marketRules (IN/AE/UK), solutions →, faqs | Industries hub, Industry detail |
| **Solutions** (5) | industry →, service →, offerFacts[3], problemStats[3], swimlane[5] (customer, business), demoNumber, qr, included/addOns/notIncluded, integrations, launchPlan[4], case →, faqs | Solution detail |
| **Cases** (`cases`, built ✅ — admin **Content → Case studies**; today: slug, order, featured, isDummy · card: client (empty = NDA), country, service, industry, card title, 2 card metrics, photo · story: headline, intro, caption, tags, facts[], short answer · results: metrics[] (value, label, before, window, source), what did not move · problem · what we built · timeline · tools + team · quote · CTA · seoTitle. Planned below.) | client or ndaFlag, industry →, services →, country, headline, metrics[] (**receipt**: result, baseline, after, window, source, excluded, signedOffBy, date), quote →, photo, featured | Work listing, Case study |
| **Quotes** | text, person, role, company, photo (consent), case → | Home, Work, Case |
| **Articles** (`articles`, built ✅ — admin **Content → Articles**; today: slug, featured, isDummy, title, shortTitle, topic, kind, excerpt, shortAnswer, cover photo + caption, body blocks (heading, paragraph, table, quote, photo, note box, numbered steps), author (name, role, initials, bio), publishedAt, updated, readMinutes, faq[], sources[], tags[], related solution slug, seoTitle. Planned below.) | title, dek, category, author →, reviewer →, publishedAt, updatedAt, readTime (auto), cover, shortAnswer, body (blocks: table, pullQuote, callout, image), faqs, sources[] (title, url, checkedAt), relatedSolution → | Insights |
| **People** | name, role, bio, photo (consent), sameAs | Bylines, About |
| **Playbooks** | title, summary, file, pages | Insights |
| **Offices** | country, address, phone, hours, timezone | Contact, footer |
| **Partners** | name, tier, verified, logo (permission) | Partner badges |
| **Leads** (built ✅) | name, email, service, timeline, budget, message, company, nda, status (new · contacted · qualified · closed · spam), sourcePage, createdAt | Admin only — filled by the website forms through the `sendLead` server action; the public API cannot create or read leads |

## Globals
- **FactSheet** (`fact-sheet`, built ✅) — entity description, tagline, founded, team, projects, markets, contact + reply time, socials, ratings, trust points, proof totals, offer promises, `isDummy` flag (single source of truth; feeds footer now, Organization JSON-LD later). Tabs: Company · Contact · Proof · Offers.
- **Navigation** (`navigation`, built ✅) — main menu (label, href, has dropdown), contact link, header button (+ mobile short label), footer columns (links + optional tag), legal links. Mega-menu contents come from the Services/Industries collections later.
- Both: public read, admin group **Settings**, `afterChange` → `revalidateTag('site-globals')`. Seeded by `npm run seed`; code fallback in `apps/web/src/content/navigation.ts`.
- **Offers** — Free AI plan bar text, dedicated-team commitments.

## Services and Service areas (built)
- Read through `apps/web/src/lib/services.ts`: `getCatalogue()` (areas + services in menu order, for menus, hubs, sitemap, llms.txt, industry pages), `getEngineHub(key)`, `getServiceDetail(area, slug)` — each cached and tagged `cms-services`.
- Saving or deleting a service or area refreshes every page that shows it, including the menus on all pages. Pages stay pre-rendered; visitors never wait for the database.
- Fallback: while either collection has no published documents, or the database cannot be reached, the code content (`service-catalogue.ts`, `service-details.ts`, `engine-hubs.ts`) is used.
- SEO: `seoTitle` / `metaDescription` seeded from `content/seo-keywords.ts`; empty falls back to the keyword map, then the quick answer.
- Still in code (same on every service page): industry cards, case results, comparison table, reviews, engagement models; the Services hub copy (`services-page.ts`); the mega-menu headings and featured case (`navigation.ts`).

## Articles and Cases (built)
- Drafts and versions on: editors save drafts, pages show **published** documents only (the public API too).
- Read through `apps/web/src/lib/content.ts` (`getArticles`, `getArticle`, `getCases`, `getCase`), mapped to the same types as `src/content`, so the templates did not change. While a collection has no published documents, or the database cannot be reached, the code content in `insights.ts`, `work.ts` and `case-studies.ts` is used.
- `afterChange` / `afterDelete` → `revalidateTag('cms-articles' | 'cms-cases')`: /insights, /work, the detail pages, sitemap.xml and llms.txt update on the next request. New slugs render on first visit (`dynamicParams = true`).
- Photos: an optional Media upload replaces the stock path (`/images/...`), so seeded photos keep working.
- Still in code: listing copy (hero, featured-case panel, filters, playbooks, newsletter, "Most read" order), `caseMeta` (updated date + reviewer).
- Not yet as planned: authors and reviewers as a **People** relation, quotes as **Quotes**, industry and services as relations, `checkedAt` on sources, auto read time.

## Rules
- A Case cannot be published without at least one complete metric receipt and client approval.
- Filter counts and "x projects" numbers are computed, never typed.
- Dummy records are flagged `isDummy: true` and blocked from production builds.
