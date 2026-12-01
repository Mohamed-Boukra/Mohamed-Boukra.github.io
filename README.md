# mohamed(1) — Mohamed Boukra's Portfolio

A bilingual (English / French) personal portfolio styled as a living Unix manual page (`man mohamed`) with an interactive drop-down CLI shell, live Euclidean geometry construction, classic math puzzles, and an automated LaTeX CV pipeline.

## Quick start

```bash
npm install
npm run dev
```

## Single source of truth: editing content

All sections (GUI man page, CLI virtual filesystem, command palette, `neofetch`, `git log --career`, JSON-LD, and LaTeX CVs) are generated from one data layer:

- `src/data/entries.json` — language-neutral facts (`id`, `kind`, `org`, `role`, `start`, `end`, `tags`, `links`, `evidence`, `status`, `cv`).
- `src/data/i18n/en.json` — English titles, summaries, and bullets keyed by entry `id`.
- `src/data/i18n/fr.json` — French titles, summaries, and bullets keyed by entry `id`.
- `src/data/i18n/ui.en.json` & `src/data/i18n/ui.fr.json` — UI strings, shell messages, help text, and section headings.
- `src/data/identity.json` — contact details (phone stored base64-encoded), skills, interests, and languages.
- `src/data/puzzles.json` — classic math puzzles for `solve` / `hint` / `answer`.

After editing any data file, run:

```bash
npm run validate    # Zod schema, EN/FR key parity, evidence file existence, integrity rules
npm run cv          # Regenerates cv/cv.en.tex and cv/cv.fr.tex
npm run build       # Validates data, updates fr.review.json, generates OG images, builds dist/
```

## Scripts

- `npm run dev` — start Astro dev server
- `npm run validate` — validate schema, EN/FR parity, and integrity rules
- `npm run cv` — generate `cv/cv.en.tex` and `cv/cv.fr.tex`
- `npm run lint` — TypeScript strict check (`tsc --noEmit`)
- `npm test` — run Vitest unit tests (data integrity, shell parser/VFS, triangle geometry)
- `npm run test:e2e` — run Playwright smoke, accessibility (axe), and screenshot tests
- `npm run build` — full production static build into `dist/`

## Deployment

The site is pure static HTML/CSS/JS (`output: 'static'`) with no host-specific APIs.

### GitHub Pages (Primary)

1. Push to `main`.
2. `.github/workflows/ci.yml` validates data, compiles `cv/cv.en.tex` and `cv/cv.fr.tex` using `xu-cheng/latex-action@v3`, runs lint + Vitest + Astro build, and deploys `dist/` to GitHub Pages (`https://mohamed-boukra.github.io/`).
3. In repository **Settings → Pages**, set **Source** to **GitHub Actions**.

### Vercel / Render / Netlify (Static Site)

- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Node version:** 22
- If deploying under a subpath, set `site` and `base` in `astro.config.mjs`.
