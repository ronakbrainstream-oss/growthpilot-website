# 06 — Motion and performance

Figma: "MOTION SPEC" frame (Docs page) + Motion variables. Tokens exported to [design/tokens](../design/tokens/).

## Motion tokens
| Token | Value | Use |
|---|---|---|
| duration/instant | 100 ms | Press feedback, toggles |
| duration/fast | 180 ms | Hover: buttons, links, chips, nav |
| duration/base | 260 ms | Cards, accordions, menus |
| duration/slow | 400 ms | Section reveal, sticky bar slide-in |
| duration/page | 500 ms | Page and shared-element transitions |
| ease/standard | cubic-bezier(0.2, 0, 0, 1) | Default |
| ease/enter | cubic-bezier(0.05, 0.7, 0.1, 1) | Things appearing |
| ease/exit | cubic-bezier(0.3, 0, 0.8, 0.15) | Things leaving (×0.75 duration) |
| ease/spring | stiffness 260 · damping 26 | Card lift, button press |
| distance/reveal | 16 px | Fade-up distance |
| stagger/children | 60 ms (max 6 items) | Lists and grids |
| scale/hover-card · press | 1.02 · 0.97 | Card image zoom · button press |

## Interactions
Page change (View Transitions; card image → hero) · prefetch on view/hover · section reveal once · button hover/press/focus · card lift · mega menu · FAQ accordion · filter chips + grid re-flow (FLIP) · Free AI plan bar · number count-up · smooth scroll (Lenis, off on touch).

## Rules
1. Animate only `transform` and `opacity`.
2. Nothing animates above the fold on first paint except a ≤300 ms hero fade.
3. `prefers-reduced-motion`: fades only; no smooth scroll, parallax or count-up.
4. Text is in the HTML at its final state — motion never hides content from search engines.
5. One moving thing per viewport; no loops or autoplay carousels.
6. Libraries (all free): Motion (React) for UI, GSAP ScrollTrigger only for scroll stories, Lenis for scroll.

## Performance budget
| Metric | Target |
|---|---|
| LCP | < 2.5 s (aim 1.5 s) on 4G mobile |
| CLS | < 0.05 |
| INP | < 200 ms |
| JS per page (gzip) | < 120 KB first load |
| Hero image | AVIF/WebP, preloaded, width/height set |
| Third-party scripts | after load (GA4, Clarity, chat) |

### Baseline (4 Dec 2026, production build on localhost, desktop 1440, browser timing API — not Lighthouse)
| Measure | Result | vs budget |
|---|---|---|
| CLS | 0 on all 15 templates | ✅ |
| Main-thread blocking | 0 ms (desktop CPU) | ✅ |
| JS first load | ~165 KB compressed | ❌ over 120 KB |
| Fonts | ~158 KB (Bricolage variable + Geist + Geist Mono + Instrument Serif) | trim |
| Images | 75–200 KB per page, AVIF/WebP via `next/image` | ✅ |
| HTML | 25–57 KB compressed (service pages ~450 KB raw — mega menu + RSC payload) | watch |

Still to do: Lighthouse / PageSpeed mobile scores on staging (Lighthouse is not installed locally), then a JS and font trim pass.
