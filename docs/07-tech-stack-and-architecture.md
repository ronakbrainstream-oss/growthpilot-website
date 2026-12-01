# 07 — Tech stack and architecture

Decision record: [ADR-0001](decisions/ADR-0001-tech-stack.md), [ADR-0002](decisions/ADR-0002-cms.md), [ADR-0003](decisions/ADR-0003-hosting.md).

## Stack
| Layer | Choice | Cost |
|---|---|---|
| Framework | **Next.js 16.4** (App Router, TypeScript, React 19 Server Components) | Free |
| CMS | **Payload 3.94** inside the same Next.js app (SQLite locally, Postgres on staging/production) | Free (MIT) |
| Styling | **Tailwind CSS** with tokens from `design/tokens` | Free |
| Database | Postgres — Neon/Supabase free tier to start | Free → ~$19–25/mo |
| Media | Cloudflare R2 / S3 via Payload storage adapter | ~Free (10 GB) |
| Hosting | **Vercel Pro** (commercial) or AWS (in-region if required) | ~$20/mo |
| Search | Pagefind (static) → Algolia if needed | Free |
| Forms → CRM | Next.js route handler → HubSpot (free CRM) | Free |
| Booking | Cal.com embed | Free |
| WhatsApp demo | WhatsApp Business API via BSP (360dialog / Twilio) | ~€49/mo + per-conversation |
| Analytics | GA4 + GTM + Microsoft Clarity (with consent) | Free |
| Motion | Motion (React), GSAP, Lenis | Free |
| Quality | ESLint, Prettier, Lighthouse CI, axe, Playwright | Free |

**Estimated running cost:** ~$20/month (website) + WhatsApp/AI usage.

## Tailwind conventions
- 1 spacing unit = 1 px (`p-16` = 16px) so classes equal Figma numbers.
- Tokens are generated: `npm run tokens` → `apps/web/src/styles/tokens.css` (`@theme`).
- Type utilities `type-display` … `type-label`; colours `bg-ink`, `text-lime` …

## App structure (target — partly built, see apps/web/README.md)
```
apps/web/
├── src/app/(site)/           ← public pages (route groups per template)
│   ├── page.tsx              ← Home
│   ├── services/[engine]/[service]/page.tsx
│   ├── industries/[slug]/page.tsx
│   ├── solutions/[slug]/page.tsx
│   ├── work/[slug]/page.tsx
│   ├── insights/[slug]/page.tsx
│   └── contact/{thank-you,booked}/page.tsx
├── src/app/(payload)/admin/  ← CMS admin
├── src/collections/          ← Payload collections (see 08-content-model)
├── src/components/           ← one folder per shared component (from Figma)
├── src/lib/seo/              ← metadata, JSON-LD builders, sitemap, llms.txt
├── src/styles/tokens.css     ← generated from design/tokens
└── tests/                    ← Playwright + axe
```

## Environments
| Env | Branch | URL (planned) |
|---|---|---|
| Local | any | localhost:3000 |
| Preview | every PR | Vercel preview URL |
| Staging | `develop` | staging.<domain> (noindex) |
| Production | `main` | <domain> |

## Rendering
Static generation + ISR (revalidate on CMS publish). Filters and search run client-side on pre-rendered data. No content behind client-only rendering.
