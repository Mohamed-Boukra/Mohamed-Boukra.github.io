# Mohamed Boukra: portfolio

Bilingual (English / French) static portfolio, live at <https://mohamedboukra.cv>. Built with Astro, strict TypeScript and hand-written CSS. One data layer feeds the pages, the in-page terminal, the JSON-LD and the LaTeX CV.

## Quick start

```bash
npm install
npm run dev
```

Node 22.

## Editing content

| File | Holds |
|---|---|
| `src/data/entries.json` | Language-neutral facts: dates, organisations, roles, links, certificates, status |
| `src/data/i18n/{en,fr}.json` | Titles, summaries and bullets, keyed by entry `id` |
| `src/data/i18n/ui.{en,fr}.json` | Interface text |
| `src/data/identity.json` | Contact details, languages, skills |

After an edit, run `npm run validate`. It checks the schema, EN/FR parity, certificate files, forbidden terms and that no plain phone number is present.

## Commands

| Command | Does |
|---|---|
| `npm run dev` | Development server |
| `npm run validate` | Data checks |
| `npm run lint` / `npm run typecheck` | ESLint and TypeScript / the same for `.astro` files |
| `npm test` | Unit tests |
| `npm run build` | Validates, then builds `dist/` |
| `npm run budgets` | Size budget, needs `dist/` |
| `npm run test:e2e` | Browser and accessibility tests against `dist/`, so build first |
| `npm run cv` | Writes `cv/cv.{en,fr}.tex` (not tracked) |

## Deployment

A push to `main` runs `.github/workflows/ci.yml`: checks, LaTeX compile, build, browser tests, then deploy to GitHub Pages. GitHub Pages cannot send custom headers, so the Content-Security-Policy is a `<meta>` tag added at build by `scripts/csp-integration.ts`.
