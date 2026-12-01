# 03 — Design system

Source of truth: Figma variables + text styles. Exported to [design/tokens/tokens.json](../design/tokens/tokens.json) (W3C design-token format) and [tokens.css](../design/tokens/tokens.css). **Re-export from Figma — never edit tokens by hand.**

## Colour
| Token | Hex | Use |
|---|---|---|
| `ink` | `#0D0F0C` | Dark sections, primary text on light |
| `ink2` | `#1A1D18` | Cards on dark |
| `paper` | `#F3F0E8` | Warm light background |
| `white` | `#FFFFFF` | Cards, alternate sections |
| `lime` | `#D4FF3F` | **Actions and live data only** (CTA, tags, highlights) |
| `ember` | `#FF5A1F` | Accent marks on dark |
| `emberText` | `#B33A0E` | Accent text on light (passes AA) |
| `muted` | `#57574F` | Secondary text on light |
| `paperMuted` | `#AEABA1` | Secondary text on dark |
| `star` / `starOnLight` | `#FFC83D` / `#9F6B00` | Rating stars only |

Rules: section backgrounds alternate (ink · paper · white); lime is never used for body text; all text pairs pass WCAG AA.

## Typography
| Style | Font | Size / line-height |
|---|---|---|
| Display | Bricolage Grotesque SemiBold | 112 / 0.92 |
| H1 | Bricolage Grotesque SemiBold | 72 / 1.02 |
| H2 | Bricolage Grotesque SemiBold | 60 / 1.02 |
| H3 | Bricolage Grotesque SemiBold | 32 / 1.15 |
| Title | Bricolage Grotesque Medium | 24 / 1.30 |
| Body L | Geist Regular | 20 / 1.55 |
| Body | Geist Regular | 17 / 1.60 |
| Body S | Geist Regular | 16 / 1.55 |
| UI | Geist Medium | 16 / 1.40 |
| Label | Geist Mono Medium | 14 / 1.40, uppercase |
| Mobile / Display · H2 | Bricolage SemiBold | 44 · 32 |

Instrument Serif Italic is used **only** for the ".ai" in the logo. Minimum text size 14 px.

## Spacing, radius, grid
Spacing scale 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128 px. Radius xs 4 · sm 8 · md 12 · lg 20 · pill 999. Desktop grid 1440 frame, 48 px side padding, 1344 content width; section padding 96–128 px.

## Imagery
See [11-images-and-licensing.md](11-images-and-licensing.md). One photo per slot, same client = same photo, 3:2 cards, portrait for full-height heroes, one brand grade.

## Accessibility
WCAG 2.2 AA · visible focus rings (ink on light, lime on dark, double ring on lime buttons) · `prefers-reduced-motion` respected · form labels always visible · touch targets ≥ 44 px.
