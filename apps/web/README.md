# apps/web — growthpilot.ai website

Next.js **16.4** + Payload CMS **3.94** + Tailwind CSS **4.3** + React 19. Node **22.23.5+** (see repo `.nvmrc`).

## Run locally
```bash
nvm use 22.23.5          # or any Node matching package.json "engines"
cd apps/web
npm install
cp .env.example .env     # then set PAYLOAD_SECRET (any long random string)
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
| `npm run seed` | Fill empty **Navigation** + **Fact sheet** globals from `src/content/navigation.ts` (`-- --force` overwrites) |

## Structure
```
src/
├── app/(frontend)/                  public site: layout (fonts, Header, Footer) · styles.css
│   ├── page.tsx                     Home
│   ├── services/page.tsx            Services overview
│   ├── services/[engine]/           Engine hub × 4 (static)
│   ├── services/[engine]/[service]/ Service detail × 36 (static, dynamicParams = false)
│   ├── contact/page.tsx             Contact
│   ├── actions/lead.ts              sendLead server action: validate → honeypot → rate limit → save Lead
│   └── not-found.tsx                404
├── app/(payload)/                   CMS admin + API (from the Payload template — do not edit by hand)
├── components/                      one folder per Figma component or page family
│   ├── aeo · breadcrumb · button · chip · faq · link · logo · motion · section · seo   shared building blocks
│   ├── header (+ mega-menu panels) · footer · forms (ConsultationForm) · platforms
│   └── home · services · engine · service · contact · not-found                        page sections
├── content/                         page copy until the CMS collections exist (DEV2) — DUMMY where marked
│   ├── service-catalogue.ts         the 36 services + URLs (single source for menus, hubs and service pages)
│   ├── home.ts · services-page.ts · engine-hubs.ts · service-details.ts · contact.ts · platforms.ts
│   └── navigation.ts                seed + fallback for the Navigation / Fact sheet globals
├── collections/                     Payload: Users, Media, Leads (website enquiries)
├── globals/                         Payload globals (admin → Settings): FactSheet, Navigation
├── lib/cms.ts                       getNavigation() / getFactSheet() — cached reads with fallback
├── lib/leads.ts                     form options + validation shared by the forms and the server action
├── lib/revalidate.ts                afterChange hook → revalidateTag('site-globals') so saves show at once
├── lib/site.ts                      site URL + absoluteUrl() for canonical links and JSON-LD
├── seed/seed-globals.ts             npm run seed
└── styles/tokens.css                GENERATED from Figma tokens — do not edit
```

Each component's doc comment names its Figma node, e.g. `Figma: "<section> Results …" (26:4292)`.

## Pages and SEO
- Every page sets `title`, `description` and a canonical URL (`metadata` / `generateMetadata`).
- JSON-LD through `components/seo/JsonLd` (+ `FaqJsonLd`; `Breadcrumb` emits BreadcrumbList). Engine hub = Service + OfferCatalog. Service detail = Service (provider, areaServed IN/AE/GB, no price) + FAQPage + BreadcrumbList. No self-serving Review/AggregateRating.
- Links to pages that are not built yet (`/work/*`, `/industries/*`, `/insights/*`, `/hire/*`) 404 for now — marked `LAUNCH CHECK` in the code.

## Leads
- The Consultation form (Home, Service detail) and the Contact form post to the `sendLead` server action, which saves to the `leads` collection (admin → **Leads**). `sourcePage` records the page the form was sent from.
- The public API cannot create or read leads (`access.create = false`; logged-in staff only for read/update/delete).
- Spam: hidden honeypot field + in-memory rate limit (5 per IP per 10 min). No CAPTCHA.
- CRM sync and email alerts are not wired yet (DEV3 — see docs/09-integrations.md).

## Content (CMS)
- Admin: `http://localhost:3010/admin` (or `:3000` with `npm run dev`) → **Settings → Navigation / Fact sheet**.
- Header and Footer read **only** from these globals. If a list is emptied or the CMS can't be reached, the values in `src/content/navigation.ts` are used, so the site never renders blank.
- Saving a global calls `revalidateTag('site-globals', { expire: 0 })`, so the next page load shows the change. No rebuild needed.
- Fact sheet values are **DUMMY** (`Contains dummy data` ticked) until the real company facts are confirmed.
- New database? Run `npm run seed` once after `npm run dev` has created the tables.

## Styling rules
- **1 Tailwind spacing unit = 1 px** (`p-16` = 16px, `gap-24` = 24px) so classes match Figma numbers.
- Colours: `bg-ink`, `text-lime`, `bg-paper`, `text-muted`, `text-ember-text` … (from Figma variables).
- Type: `type-display`, `type-h1` … `type-label` utilities (font, size, line-height, weight, tracking).
- Radius: `rounded-xs/sm/md/lg/pill` · Easing: `ease-standard/enter/exit` · durations via `var(--duration-fast)` etc.
- Never hard-code a colour, font size or duration that exists as a token.
