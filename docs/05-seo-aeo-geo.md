# growthpilot.ai: SEO · AEO · GEO playbook (v2, 30 Nov 2026)

Scope: the 16 desktop templates in Figma ("🌐 Website pages"). The site flow map "00 — SITE FLOW" shows the same system visually.
- **SEO** = rank in Google.
- **AEO** = be the quoted answer in AI Overviews, featured snippets and voice.
- **GEO** = be cited by ChatGPT, Gemini, Perplexity and Copilot.

---

## 1. Site architecture (hub → spoke, max 3 clicks from Home)

| Level | URL pattern | Template | Indexed |
|---|---|---|---|
| Home | `/` | Home | ✅ |
| Hub | `/services` | Services overview | ✅ |
| Hub | `/services/{build\|grow\|automate\|scale}` | Engine hub (×4) | ✅ |
| Spoke | `/services/{engine}/{service}` | Service detail (36) | ✅ |
| Page | `/dedicated-teams` | Dedicated teams | ✅ |
| Hub | `/industries` | Industries hub | ✅ |
| Spoke | `/industries/{slug}` | Industry detail (10) | ✅ |
| Spoke | `/solutions/{slug}` | Solution detail (5) | ✅ |
| Hub | `/work` | Work listing | ✅ |
| Spoke | `/work/{client-slug}` | Case study detail | ✅ |
| Hub | `/insights` | Insights listing | ✅ (page 2+ `noindex,follow`) |
| Spoke | `/insights/{slug}` | Insights article | ✅ |
| Page | `/about`, `/contact` | About, Contact | ✅ |
| Utility | `/contact/thank-you`, `/contact/booked` | Thank-you, Call booked | ❌ `noindex,nofollow` |

Rules:
- Lowercase, hyphenated slugs with no dates or IDs. Each slug matches the H1 topic.
- Filtered and search URLs (`/work?service=automate`, `/insights?q=`) are **canonical to the unfiltered hub** and `noindex,follow`.
- Markets: one global English site (`en`) with `x-default`. Show prices in INR, AED and GBP inside the content. Add `/en-ae/` or `/en-gb/` folders + hreflang **only** when a page has real local content (local proof, team, terms).
- Breadcrumbs on every page except Home and the utility pages, mirroring the URL (BreadcrumbList).

## 2. Page anatomy (every indexable template)

```
Header (Book a 15-min call)
H1: the outcome, phrased the way buyers search
Hero + one primary CTA
SHORT ANSWER block   ← AEO/GEO (component “AEO answer block”)
Body sections (proof, process, comparison…)
Related (3–4 internal links: up, sideways, down)
FAQ (3–5, FAQPage)
Final CTA
Footer (entity facts, offices, legal)
```

Status after this pass:

| Template | Short answer | FAQ | Related links | Reviewed/updated |
|---|---|---|---|---|
| Home | ✅ added | ✅ (real answers now) | via sections | ✅ |
| Services overview | ✅ added | ✅ | engine links | ✅ |
| Engine hub | ✅ added | ✅ | other engines | ✅ |
| Service detail | ✅ (existing “Quick answer”) | ✅ | ✅ | ✅ added |
| Dedicated teams | ✅ added | ✅ | ✅ added | ✅ |
| Industries hub | ✅ added | ✅ added | more industries | ✅ |
| Industry detail | ✅ added | ✅ | services used | ✅ |
| Solution detail | ✅ added | ✅ | ✅ added | ✅ |
| Work listing | ✅ added | ✅ added | cards | ✅ |
| Case study | ✅ added (summary) | — (summary is enough) | more work | ✅ client-approved |
| Insights article | ✅ | ✅ | ✅ | ✅ author + reviewer |
| About | ✅ added (entity facts) | ✅ | — | ✅ |

## 3. AEO writing rules (Short answer + FAQ)
- The question is an H2, phrased exactly as people ask it ("What is…", "How much does…", "Which…").
- The answer is **40–60 words** and stands alone: what it is, who it's for, the outcome, one number. No "we" in the first sentence of the definition. No jargon.
- 3 key facts under the answer: time, scope or markets, result.
- FAQs: 3–5 per page. Each answer is 1–3 sentences, and the first sentence answers the question.
- Lists and tables for comparisons (chatbot vs workflow vs agent, cost tables). AI engines quote structured text.
- Show **Updated {date} · Reviewed by {name, role}** on every answer block. Update the date only when the content changes.

## 4. GEO rules (getting cited by AI assistants)
1. **One entity, the same facts everywhere:** "growthpilot.ai: software, marketing and AI automation partner for SMEs and mid-market in India, the UAE and the UK, founded 2019, 60+ people." The same wording on Home, About, the footer, Organization schema, LinkedIn and directories.
2. **Original, checkable numbers:** baseline → result, time window, source, client approval (the "metric receipt"). AI engines prefer specific, sourced claims.
3. **Named people:** author pages (`/about/team/{name}`, phase 2) with role, expertise and links. `reviewedBy` on articles.
4. **Dated sources list** at the end of articles.
   - *Built (4 Dec 2026):* `/robots.txt` allows all crawlers (AI bots included) and only blocks `/admin`, `/api/`, `/contact/thank-you` and `/contact/booked`; it links `/sitemap.xml`. `/llms.txt` is not built yet.
5. **`/llms.txt`** listing key pages with one-line summaries (services, engines, industries, solutions, work, insights). Keep `robots.txt` open to GPTBot, Google-Extended, PerplexityBot and ClaudeBot unless legal decides otherwise.
6. **Mentions off-site:** Clutch, G2, Google Business Profile, partner directories and guest articles, all using the same entity description.
7. No city names in global copy (brand rule). Use markets: India · UAE · UK.

## 5. Structured data per template (JSON-LD)

| Template | Types |
|---|---|
| All pages | `Organization` (logo, sameAs, contactPoint, areaServed: IN, AE, GB) in a site-wide graph, `WebSite`, `BreadcrumbList` |
| Home | + `WebPage` |
| Services overview | `CollectionPage` + `ItemList` (engines/services) + `FAQPage` |
| Engine hub | `Service` (serviceType = engine) + `ItemList` (child services) + `FAQPage` |
| Service detail | `Service` (provider = Organization, areaServed, offers without price) + `FAQPage` |
| Dedicated teams | `Service` + `FAQPage` |
| Industries hub | `CollectionPage` + `ItemList` + `FAQPage` |
| Industry detail | `Service` (audience = industry) + `FAQPage` |
| Solution detail | `Service` (or `Product` if packaged) + `FAQPage` + `HowTo` for the 5-step journey (optional) |
| Work listing | `CollectionPage` + `ItemList` + `FAQPage` |
| Case study | `Article` (about = client Organization, author, datePublished, dateModified) |
| Insights listing | `Blog` + `ItemList` |
| Insights article | `Article`/`BlogPosting` (author `Person`, `reviewedBy`, dates, image) + `FAQPage` |
| About | `AboutPage` + `Organization` + `Person` (leadership) |
| Contact | `ContactPage` + `Organization.contactPoint` |
| Thank-you / Call booked | none (`noindex`) |

Don't use self-serving `AggregateRating`/`Review` markup for our own services. Show ratings as text and logos only.

## 6. Internal linking matrix

| From → | Must link to |
|---|---|
| Home | 4 engine hubs, Industries hub, Work, Insights, About, top 3 cases |
| Engine hub | all its services, 3 results (cases), other 3 engines, Dedicated teams |
| Service detail | parent engine, 2–3 industries it serves, 1 solution, 2 cases, 2 articles |
| Industry detail | 3–4 services used, its solutions, 1–2 cases, 2 articles |
| Solution detail | its industry, its service, its case, 1 article (cost/how-to) |
| Case study | services used, industry, solution (if any), 3 more cases |
| Article | 1 solution or service (right rail), 3 related articles, the relevant industry |
| Dedicated teams | Services overview, Build engine, team case, 1 article |

Anchor text describes the target ("WhatsApp booking assistant for clinics"), never "read more" alone. Body links: 3–8 per 1,000 words. No orphan pages: every spoke has at least 3 inbound links.

## 7. Metadata patterns
- **Title** (≤ 60 chars): `{Outcome / topic} | growthpilot.ai`, e.g. "AI Agent Development for SMEs | growthpilot.ai"
- **Meta description** (≤ 155): Short-answer sentence plus one number plus the CTA verb.
- **OG image:** template-based (dark brand card, H1 and one number). Never a stock photo alone.
- One H1 per page. H2s are questions where possible.

## 8. Conversion paths (one primary action per page)

| Page type | Primary CTA | Context CTA | Destination |
|---|---|---|---|
| All | Book a 15-min call (header + final) | — | Booking → `/contact/booked` |
| Service / Engine | Book a 15-min call | AI readiness check | Contact → `/contact/thank-you` |
| Solution | Try the demo on WhatsApp | Book a call | WhatsApp demo / booking |
| Dedicated teams | Get named profiles in 2 days | Book a call | Short form → thank-you |
| Industry | Free funnel / lead-response audit | Book a call | Contact |
| Article | Right-rail audit card | Newsletter | Contact / subscribe |
| Work / Case | Book a call | Reference call request | Contact |

Track these events (GA4 + CRM): `cta_book_call`, `form_start`, `form_submit`, `booking_complete`, `whatsapp_demo_start`, `playbook_download`, `newsletter_signup`, `profile_request`. Report AI-search referrals separately (chatgpt.com, perplexity.ai, gemini.google.com, copilot.microsoft.com).

## 9. Technical SEO checklist
- Core Web Vitals: LCP < 2.5 s (preload the hero image, AVIF/WebP, width/height set), CLS < 0.1, INP < 200 ms.
- Images: descriptive file names and alt text, lazy-load below the fold, served at 1×/2×. Currently **CC0 StockSnap only**, logged in `stock-photos/SOURCES.md`.
- `sitemap.xml` split by type (pages, services, industries, work, insights), plus `lastmod` from the CMS "Updated" field.
- Canonicals on all pages. 301 old URLs. 404 page (phase 2).
- Server-rendered HTML for the Short answer, FAQ and tables (no content hidden behind JS-only tabs). FAQ accordions render answers in the HTML.

## 10. Content workflow (scalable)
1. **Brief:** target question + intent + the page to link up to (hub).
2. **Draft:** Short answer first, then body, FAQ and sources.
3. **Expert review:** a named reviewer signs off (`reviewedBy`).
4. **Publish:** schema validated (Rich Results Test), internal links added both ways (new page ↔ hub ↔ 2 siblings).
5. **Refresh:** every 6 months or when numbers change; update the "Updated" date and `dateModified`.
6. **Measure:** Search Console queries, AI-referral traffic, citations check (ask ChatGPT, Perplexity and Gemini the page's question monthly).

Dummy data rule: every number and name in Figma is dummy until it's in the DUMMY data register and approved by the client.

---

## 11. Shared components → code → schema (added 1 Dec 2026)
Build once in Figma (🧩 Components page), once in code (React + Tailwind), reuse everywhere.

| Component | HTML / schema output | Rule |
|---|---|---|
| Breadcrumb (Dark/Light) | `<nav aria-label="Breadcrumb"><ol>` + BreadcrumbList | Mirrors the URL |
| AEO answer block | `<h2>` question + `<p>` 40–60 words | Updated + Reviewed by |
| FAQ item (Closed/Open) | `<details>/<summary>` + FAQPage | Answer is in the HTML even when closed |
| Metric receipt | `<figure>` + table | Baseline · window · source · sign-off |
| Byline | `<address>` + Article author / reviewedBy / dates | — |
| Related links | `<nav aria-label="Related">` | 1 up · 2 sideways · 1 down, descriptive anchor text |
| Fit check | two `<ul>` | Every "not a fit" names an alternative |
| Partner badges | `<ul>` | Text only until partner permission |
| Filter chip | `<button aria-pressed>` | Filtered URLs canonical to the hub |
| Free AI plan bar | `<aside>` form | After 50% scroll, never over the hero |

## 12. Motion without hurting SEO
- Figma variables **Motion/** become CSS custom properties: durations 100/180/260/400/500 ms, standard/enter/exit easings, a 16px reveal, a 60ms stagger.
- Animate only transform and opacity. Text is in the HTML at its final state, and motion starts from visible content.
- `prefers-reduced-motion` gets fades only: no smooth scroll and no count-up.
- Next.js prefetch + the View Transitions API for page changes. Motion (React) for UI, GSAP ScrollTrigger only for scroll stories, Lenis for smooth scroll (off on touch). All free.
- Full spec: the "MOTION SPEC" frame on the Docs page. Click-through prototype: 3 flows on Website pages (Main, Content, Proof).
