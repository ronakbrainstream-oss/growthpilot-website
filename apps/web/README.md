# apps/web — growthpilot.ai website

Next.js **16.4** + Payload CMS **3.94** + Tailwind CSS **4.3** + React 19. Node **22.23.5+** (see repo `.nvmrc`).

## Run locally
```bash
nvm use 22.23.5          # or any Node matching package.json "engines"
cd apps/web
npm install
cp .env.example .env     # then set PAYLOAD_SECRET (random, 32+ characters), NEXT_PUBLIC_SITE_URL, LEAD_NOTIFY_TO
npm run dev              # http://localhost:3000  ·  CMS admin: /admin
```
Local database = SQLite file (`DATABASE_URL=file:./web.db`, git-ignored). Staging/production use Postgres (switch the adapter in `src/payload.config.ts` before DEV2).

## Scripts
| Script | What it does |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` / `start` | Production build / serve |
| `npm run lint` · `typecheck` | ESLint (Next flat config) · TypeScript |
| `npm run tokens` | Regenerate `src/styles/tokens.css` from `design/tokens/tokens.json` |
| `npm run generate:types` | Payload types after changing collections/globals |
| `npm run seed` | Fill empty **Navigation** + **Fact sheet** globals, then add missing **Services**, **Service areas**, **Articles** and **Case studies** from `src/content` |
| `npm run seed:force` | Overwrite the globals, services, service areas, articles and case studies with those defaults (wipes admin edits; `payload run` drops `--force`, so this sets `SEED_FORCE=1`) |

## Structure
```
src/
├── app/(frontend)/                  public site: layout (fonts, Header, Footer) · styles.css
│   ├── page.tsx                     Home
│   ├── services/page.tsx            Services overview
│   ├── services/[engine]/           Engine hub × 4 (static)
│   ├── services/[engine]/[service]/ Service detail × 36 (static, dynamicParams = false)
│   ├── dedicated-teams/page.tsx     Dedicated teams
│   ├── industries/page.tsx          Industries hub
│   ├── industries/[slug]/           Industry detail × 10 (static, dynamicParams = false)
│   ├── solutions/[slug]/            Solution detail × 5 (static, dynamicParams = false)
│   ├── work/page.tsx                Work listing (client-side filter synced to ?service=&industry=)
│   ├── work/[slug]/                 Case study detail × 7 (static)
│   ├── insights/page.tsx            Insights listing (search ?q=, topics ?topic=, playbooks, newsletter UI)
│   ├── insights/[slug]/             Insights article × 9 (static)
│   ├── about/page.tsx               About (menu anchors #story #how-we-work #leadership #offices #careers)
│   ├── contact/thank-you/           Thank-you (noindex; contact form redirects here)
│   ├── contact/booked/              Call booked (noindex; sample booking until a booking tool exists)
│   ├── contact/page.tsx             Contact
│   ├── actions/lead.ts              sendLead server action: validate → honeypot → rate limit → save Lead
│   └── not-found.tsx                404
├── app/sitemap.ts                   /sitemap.xml (all indexable pages)
├── app/robots.ts                    /robots.txt (blocks /admin, /api, thank-you, booked)
├── app/favicon.ico · icon.svg · apple-icon.png   icons from the logo mark
├── app/(payload)/                   CMS admin + API (from the Payload template — do not edit by hand)
├── components/                      one folder per Figma component or page family
│   ├── aeo · breadcrumb · button · chip · faq · link · logo · motion · section · seo   shared building blocks
│   ├── header (+ mega-menu panels) · footer · forms (ConsultationForm) · platforms
│   └── home · services · engine · service · teams · industries · industry · solution · work · case · insights · article · about · next-steps · contact · not-found   page sections
├── content/                         page copy until the CMS collections exist (DEV2); seed + fallback for Articles and Cases — DUMMY where marked
│   ├── service-catalogue.ts         the 36 services + URLs (single source for menus, hubs and service pages)
│   ├── home.ts · services-page.ts · engine-hubs.ts · service-details.ts · contact.ts · platforms.ts
│   ├── dedicated-teams.ts · industries.ts (hub + 10 details) · solutions.ts (5) · work.ts (7 cases)
│   ├── case-studies.ts (7) · insights.ts (9 articles) · about.ts · next-steps.ts (thank-you + call booked)
│   └── navigation.ts                seed + fallback for the Navigation / Fact sheet globals
├── collections/                     Payload: Services, Engines (Service areas), Articles, Cases (admin → Content), Leads (website enquiries), Media (JPEG/PNG/WebP/AVIF only, ≤10 MB), Users
├── fields/image.ts                  shared fields: photo (upload or path), lists of lines, slug
├── hooks/notifyNewLead.ts           emails LEAD_NOTIFY_TO when a lead is saved
├── globals/                         Payload globals (admin → Settings): FactSheet, Navigation
├── lib/cms.ts                       getNavigation() / getFactSheet() — cached reads with fallback
├── lib/content.ts                   getArticles() / getCases() … — cached reads of Articles and Cases with code fallback
├── lib/services.ts                  getCatalogue() / getEngineHub() / getServiceDetail() — cached reads of Services and Service areas with code fallback
├── lib/leads.ts                     form options + validation shared by the forms and the server action
├── lib/revalidate.ts                save hooks → revalidateTag('site-globals' · 'cms-services' · 'cms-articles' · 'cms-cases') so saves show at once
├── lib/use-query-params.ts         URL query state for static pages (Work filter, Insights search/topics)
├── lib/site.ts                      site URL + absoluteUrl() for canonical links and JSON-LD
├── seed/seed-globals.ts · seed-services.ts · seed-content.ts   npm run seed
└── styles/tokens.css                GENERATED from Figma tokens — do not edit
```

Each component's doc comment names its Figma node, e.g. `Figma: "<section> Results …" (26:4292)`.

## Pages and SEO
- Every page sets `title`, `description` and a canonical URL (`metadata` / `generateMetadata`).
- JSON-LD through `components/seo/JsonLd` (+ `FaqJsonLd`; `Breadcrumb` emits BreadcrumbList). Engine hub = Service + OfferCatalog. Service detail, Dedicated teams, Industry detail and Solution detail = Service (provider, areaServed IN/AE/GB, no price) + FAQPage + BreadcrumbList. Industries hub and Work = CollectionPage + ItemList. No self-serving Review/AggregateRating.
- Links to pages that are not built yet (`/careers`, `/privacy`, `/terms`, `/cookies` — no Figma design yet) 404 for now — marked `LAUNCH CHECK` in the code.

## Leads
- The Consultation form (Home, Service detail) and the Contact form post to the `sendLead` server action, which saves to the `leads` collection (admin → **Leads**). `sourcePage` records the page the form was sent from.
- The public API cannot create or read leads (`access.create = false`; logged-in staff only for read/update/delete).
- Spam: hidden honeypot field + in-memory rate limit (5 per IP per 10 min). No CAPTCHA.
- New-lead alert: `hooks/notifyNewLead.ts` emails `LEAD_NOTIFY_TO` (plain text, reply-to the visitor, admin link). **No email adapter yet**, so Payload prints the email to the server log; add Resend or SMTP in `payload.config.ts` (`email:`) to send for real. A failed email never blocks saving the lead.
- CRM sync is not wired yet (DEV3 — see docs/09-integrations.md).

## Security
- `next.config.ts` sends security headers on every response (site, API, admin): `X-Frame-Options: SAMEORIGIN` + `frame-ancestors 'self'`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, HSTS. `X-Powered-By` is off. No script CSP yet (the Payload admin needs inline scripts).
- Public API: Leads and Users return 403 without login; nobody can create leads or users through REST/GraphQL; the GraphQL playground is off in production.
- `metadataBase` comes from `NEXT_PUBLIC_SITE_URL`, so canonical and Open Graph URLs use the real domain.

## Responsive
- Built desktop-first from the 1440 Figma frames; checked with no sideways scroll at 375, 768, 1024, 1100, 1200, 1280, 1366 and 1440 (all pages, 4 Dec 2026).
- 1024–1279: header shows the short CTA (`shortLabel`) and hides the Contact link; Contact and article layouts stack or narrow; two-column grids use `minmax(0,Npx)` + `minmax(320px,1fr)` so 1440 keeps the Figma widths.
- Mobile and tablet designs (D1/D2) are not in Figma yet — current small-screen layouts are code-only.

## Deploy (staging: Vercel + Neon)

Local development uses the SQLite file. When `DATABASE_URL` starts with `postgres://` or `postgresql://`, the app
switches to Postgres and runs the migrations in `src/migrations` on first start. When `BLOB_READ_WRITE_TOKEN` is
set, admin image uploads go to Vercel Blob.

1. **Neon** (free): create a project in the Mumbai or London region. Copy the *pooled* connection string.
2. **Vercel** (Hobby): import the GitHub repo. Set **Root Directory** to `apps/web` (framework is detected as Next.js).
3. **Storage → Blob**: create a Blob store and connect it to the project. This adds `BLOB_READ_WRITE_TOKEN`.
4. **Environment variables** (Vercel → Settings): `DATABASE_URL` (Neon string), `PAYLOAD_SECRET` (a new long random
   string), `NEXT_PUBLIC_SITE_URL` (the Vercel URL until the real domain is live), `LEAD_NOTIFY_TO`.
5. **Deploy** the branch. Then open `/admin` and create the first admin user. The site runs on the built-in fallback
   content until the fact sheet and navigation are edited in the admin.

Schema change in a collection or global: run `npm run payload migrate:create <name>` with a Postgres `DATABASE_URL`
and commit the new file in `src/migrations`.

## Content (CMS)
- Admin: `http://localhost:3010/admin` (or `:3000` with `npm run dev`) → **Settings → Navigation / Fact sheet**.
- Header and Footer read **only** from these globals. If a list is emptied or the CMS can't be reached, the values in `src/content/navigation.ts` are used, so the site never renders blank.
- Saving a global calls `revalidateTag('site-globals', { expire: 0 })`, so the next page load shows the change. No rebuild needed.
- Fact sheet values are **DUMMY** (`Contains dummy data` ticked) until the real company facts are confirmed.
- **Content → Services / Service areas**: the 36 service pages, the 4 area pages, the Services menu (desktop and mobile), the Services hub list, industry service links, sitemap and llms.txt read from here. Name, order and "Trending" drive the menus. A new published service gets its page on first visit.
- **Content → Articles / Case studies**: the Insights and Work pages read from here (published only; drafts stay private). Saving or deleting refreshes the listing, the page, the sitemap and llms.txt. While a collection is empty, the code content in `src/content` is shown.
- Seeded articles and cases have **Contains dummy data** ticked — numbers, people and quotes are DUMMY until approved.
- New database? Run `npm run seed` once after `npm run dev` has created the tables.

## Styling rules
- **1 Tailwind spacing unit = 1 px** (`p-16` = 16px, `gap-24` = 24px) so classes match Figma numbers.
- Colours: `bg-ink`, `text-lime`, `bg-paper`, `text-muted`, `text-ember-text` … (from Figma variables).
- Type: `type-display`, `type-h1` … `type-label` utilities (font, size, line-height, weight, tracking).
- Radius: `rounded-xs/sm/md/lg/pill` · Easing: `ease-standard/enter/exit` · durations via `var(--duration-fast)` etc.
- Never hard-code a colour, font size or duration that exists as a token.
