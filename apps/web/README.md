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
| `npm run generate:types` | Payload types after changing collections |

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
├── content/navigation.ts  Nav + footer content (moves to a Payload global in DEV2)
├── collections/           Payload: Users, Media (template)
└── styles/tokens.css      GENERATED from Figma tokens — do not edit
```

## Styling rules
- **1 Tailwind spacing unit = 1 px** (`p-16` = 16px, `gap-24` = 24px) so classes match Figma numbers.
- Colours: `bg-ink`, `text-lime`, `bg-paper`, `text-muted`, `text-ember-text` … (from Figma variables).
- Type: `type-display`, `type-h1` … `type-label` utilities (font, size, line-height, weight, tracking).
- Radius: `rounded-xs/sm/md/lg/pill` · Easing: `ease-standard/enter/exit` · durations via `var(--duration-fast)` etc.
- Never hard-code a colour, font size or duration that exists as a token.
