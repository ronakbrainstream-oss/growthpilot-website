# 04 — Components

Every UI element is a **shared component** in Figma (🧩 Components page) and will be one React component in code. Full generated list: [generated/component-catalogue.md](generated/component-catalogue.md) (120 components incl. 22 icons and brand logos).

## SEO · AEO · GEO components
| Component | Used on | HTML / schema output | Rule |
|---|---|---|---|
| Breadcrumb (Dark/Light) | All except Home & utility | `<nav aria-label="Breadcrumb"><ol>` + BreadcrumbList | Mirrors the URL |
| AEO answer block | 11 pages under the hero | `<h2>` question + `<p>` 40–60 words | Updated + Reviewed-by line |
| FAQ item (Closed/Open) | All indexable pages | `<details>`/button + region · FAQPage | Answer in HTML when closed |
| Metric receipt | Work, Case study | `<figure>` + table | Baseline · window · source · sign-off |
| Byline | Articles, cases | `<address>` · Article author/reviewedBy/dates | — |
| Related links | Service, Solution, Industry, Dedicated, Article | `<nav aria-label="Related">` | 1 up · 2 sideways · 1 down |
| Fit check | Service, Solution | two `<ul>` | Every "not a fit" names an alternative |
| Partner badges strip | 6 pages | `<ul>` text badges | Text only until partner permission |
| Filter chip (4 states) | Work, Insights | `<button aria-pressed>` | Count 0 → disabled, not hidden |
| Free AI plan bar (Desktop/Mobile) | All except contact flow | `<aside>` form (2 fields) | After 50 % scroll, never over hero |

## Core UI components
Header (Theme Dark/Light) · Header — Mobile · Footer (Light) · Footer — Mobile · Button (Primary/Ghost/Lime/Ghost on dark × Default/Hover/Focus/Disabled) · Chip · Nav item · Text link · Section header · Engine card · Case study card · Article card · Review card · Plan card · Industry use-case card · Related service card · Hero proof card (6 variants) · Form field / Select / Textarea · Budget chip · Day chip · Time slot · Chat widget · Office clock · Logo set · Icons (Lucide).

## Interaction states (wired in the Figma prototype)
Buttons hover · FAQ open/close · case and article card hover · nav items · mega-menu links · filter chips · booking day/time slots · budget chips. Durations/easing: see [06-motion-and-performance.md](06-motion-and-performance.md).

## Rules
1. Never detach an instance to change it — add a variant or a property instead.
2. Select/rename components **by ID** in scripts, never by name (two components can share a variant name).
3. A new component needs: name, description, variants for every state, and a row in this table.
