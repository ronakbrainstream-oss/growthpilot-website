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

## Structure (so far)
```
src/
├── app/(frontend)/        layout (fonts, Header, Footer) · styles.css · page.tsx (TEMP foundation preview)
├── app/(payload)/         CMS admin + API (from the Payload template — do not edit by hand)
├── components/
│   ├── button/Button.tsx  Figma "Button" — primary · ghost · lime · ghostOnDark, arrow chip
│   ├── logo/Logo.tsx      Figma "Logo" — onDark / onLight, mobile 27px / desktop 36px mark
│   ├── header/            Header (dark/light, 64px mobile / 97px desktop) + MobileMenu
│   └── footer/            Footer (Light) + SocialIcon
├── content/navigation.ts  Seed + fallback values for the globals (not the live source)
├── collections/           Payload: Users, Media (template)
├── globals/               Payload globals (admin → Settings): FactSheet, Navigation
├── lib/cms.ts             getNavigation() / getFactSheet() — cached reads with fallback
├── lib/revalidate.ts      afterChange hook → revalidateTag('site-globals') so saves show at once
├── seed/seed-globals.ts   npm run seed
└── styles/tokens.css      GENERATED from Figma tokens — do not edit
```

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
