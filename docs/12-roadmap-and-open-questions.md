# 12 — Roadmap and open questions

## Done (design)
- 16 desktop templates, mega menus, states, prototype (133 links, 3 flows)
- Design system, motion tokens, interactive components, SEO/AEO/GEO component kit
- SEO · AEO · GEO playbook, fact sheet, image library v2, competitor research

## Next
| Phase | Work | Status |
|---|---|---|
| **D1** | Mobile (16 pages; update Home mobile) + mobile variants of new components | Not started |
| **D2** | Tablet (16 pages) | Not started |
| **D3** | Missing states: filter empty state, form error/success, hover for cards/menus | Not started |
| **B1** | Business inputs (see open questions) | Waiting |
| **DEV0** | Scaffold `apps/web` (Next.js 16 + Payload 3.94 + Tailwind 4), tokens → theme, fonts | **Done** (commit cade118) |
| DEV1 | Core components: Logo, Button, Header (+ mobile menu), Footer, **mega menus** (Services, Industries, Resources, Company), section head, AEO answer block, FAQ, breadcrumb, chips, text links, motion reveal | **Done for desktop** — mobile/tablet variants come with D1/D2 |
| DEV2 | CMS collections + templates · **globals Fact sheet + Navigation done** (Header/Footer read from CMS) · **Home desktop built** (branch `feature/home-desktop`; copy in `src/content/home.ts`, moves to CMS later) · **Leads collection** (consultation form → admin) · **Services overview desktop built** (`/services`; service catalogue in `src/content/service-catalogue.ts`, 36 services, one source for the mega menu) · **Engine hubs desktop built** (`/services/[engine]`, 4 static pages; copy in `src/content/engine-hubs.ts` — Build/Grow/Scale drafted from the Automate template, DUMMY) · **Service detail desktop built** (`/services/[engine]/[service]`, 36 static pages, 14 sections; copy in `src/content/service-details.ts` — AI agent development from Figma, the other 35 DUMMY drafts; JSON-LD Service + FAQPage + BreadcrumbList) · **Dedicated teams, Industries hub, Industry detail (10), Solution detail (5), Work listing desktop built** (copy in `src/content/dedicated-teams.ts`, `industries.ts`, `solutions.ts`, `work.ts`; Real estate + Clinic booking assistant from Figma, the other 9 industries and 4 solutions DUMMY drafts; Work filter keeps `?service=&industry=` in the URL) · **Case study detail (7), Insights listing + article (9), About, Thank-you, Call booked desktop built** (copy in `case-studies.ts`, `insights.ts`, `about.ts`, `next-steps.ts`; Northpeak case + cost article from Figma, the rest DUMMY; contact form redirects to `/contact/thank-you`; `/sitemap.xml` added) — all 17 Figma desktop templates built · **4 Dec 2026:** responsive pass (no sideways scroll 375–1440 on every page; 1440 unchanged), backend hardening (security headers, `metadataBase`, `robots.txt`, favicon, image-only media uploads, new-lead email hook — provider still to choose) | **Started** |
| STG | Staging setup: **Neon Postgres** (decided 1 Dec 2026; free tier, Mumbai or London region) — swap `db-sqlite` → `db-postgres`, set `DATABASE_URL`, run `npm run seed`. Company creates the Neon account and shares the connection string privately (never in chat/git). Local dev stays on SQLite. | When staging starts |
| DEV3 | Integrations, SEO (JSON-LD, sitemaps, llms.txt), performance pass | On hold |
| DEV4 | Content entry (real data), QA, launch | On hold |
| Later | Country topic articles, video testimonials, author pages, Guides/Partners/FAQ, country sub-sites | Backlog |

## Open questions (business)
1. Final **brand name, domain and logo** (growthpilot.ai is a placeholder).
2. Real **case studies** (min. 3) with client approval and metric receipts.
3. Real **team** names, roles, photos (with consent); who is the reviewer on content?
4. **Partner status** to verify (WhatsApp BSP, HubSpot, AWS, Google, Meta).
5. Dedicated-team **commitments** sign-off: 2-day profiles, 10-day replacement, 30-day notice, INR/AED/GBP invoicing (legal + finance).
6. **Legal review:** market-rules tables, patient-data/consent claims, privacy policy.
7. **Offices**: addresses, phones, hours per market.
8. Hosting region requirement (Vercel global vs AWS in-region).
9. CRM choice confirmed (HubSpot vs Zoho) and WhatsApp BSP.
10. Who owns content updates after launch (CMS editors)?
11. **Email provider** for lead alerts and password resets: Resend, SMTP or a HubSpot workflow? Plus the alert recipients (`LEAD_NOTIFY_TO`).
12. ~~**Pages without a design:** Careers, Privacy, Terms, Cookies~~ — **built 8 Dec 2026** without a Figma design (site patterns). Legal copy is a draft for legal review (question 6); careers roles are DUMMY.
13. **Enquiry popup** (8 Dec 2026): opens from the header "Let's talk" button, `#enquiry` links, or by itself once per visit (30 s / exit intent, after the cookie choice, 7-day snooze). Confirm the timing and the "6 wks to first result" stat.
14. **Analytics / marketing tags**: the cookie consent popup is live; any tag added later must check `hasConsent()` (`apps/web/src/lib/consent.ts`) and get a row in the Cookie Policy table.

Everything marked dummy is listed in [generated/dummy-data-register.md](generated/dummy-data-register.md).
