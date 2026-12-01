# 02 — Sitemap and user flows

Figma: "00 — SITE FLOW" map + "goes to" lines above every page. Full section list: [generated/page-inventory.md](generated/page-inventory.md).

## Page templates (16 desktop — done)

| # | Template | URL | Index | Primary CTA |
|---|---|---|---|---|
| 01 | Home | `/` | ✅ | Book a 15-min call |
| 02 | Services overview | `/services` | ✅ | Book a 15-min call |
| 03 | Engine hub (×4) | `/services/{build\|grow\|automate\|scale}` | ✅ | Book call · AI readiness check |
| 04 | Service detail (×36) | `/services/{engine}/{service}` | ✅ | Book call |
| 05 | Dedicated teams | `/dedicated-teams` | ✅ | Get named profiles in 2 days |
| 06 | Industries hub | `/industries` | ✅ | Book call |
| 07 | Industry detail (×10) | `/industries/{slug}` | ✅ | Free funnel audit |
| 08 | Solution detail (×5) | `/solutions/{slug}` | ✅ | Try the demo on WhatsApp |
| 09 | Work listing | `/work` | ✅ (filters → canonical) | Book call |
| 10 | Case study detail | `/work/{client}` | ✅ | Book call |
| 11 | Insights listing | `/insights` | ✅ page 1 | Playbooks · newsletter |
| 12 | Insights article | `/insights/{slug}` | ✅ | Audit (right rail) |
| 13 | About | `/about` | ✅ | Book call |
| 14 | Contact | `/contact` | ✅ | Send enquiry |
| 15 | Thank-you | `/contact/thank-you` | ❌ noindex | Book a slot |
| 16 | Call booked | `/contact/booked` | ❌ noindex | Add to calendar |

Plus states: Services mega menu · Industries mega menu · Consultation "send a message" · Chat widget · Free AI plan bar (desktop + mobile).

## Journeys (prototype flows in Figma)
| Flow | Path |
|---|---|
| **Main** | Home → Services overview → Engine hub → Service detail → Contact → Thank-you → Call booked |
| **Content** | Insights listing → Article → Solution detail → Book a call |
| **Proof** | Work listing → Case study → Contact |

## Navigation
Header: Services ▾ · Industries ▾ · Work · Resources ▾ · Company ▾ · Contact · **Book a 15-min call**. (No "Pricing" — removed 30 Nov.)

## Conversion paths
| From | Action | Lands on |
|---|---|---|
| Any page (header / final CTA) | Book a 15-min call | Booking → `/contact/booked` |
| Contact form (3 required fields) | Send enquiry | `/contact/thank-you` |
| Free AI plan bar (after 50 % scroll) | Email + "what to improve" | `/contact/thank-you?offer=ai-plan` |
| Solution | WhatsApp demo | WhatsApp (demo number) |
| Dedicated teams | Named profiles | short form → thank-you |
