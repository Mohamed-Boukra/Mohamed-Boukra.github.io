# Changelog

Entries M0 and later describe the retired man-page site and are kept as history.

## v11 (branch `v11`, not deployed)
- Terminal: capture-the-flag game with 50 challenges in six levels. Every flag opens a piece of the dossier (education, skills, certificates, roles, projects). New tools: `base64`, `xxd`, `rot`, `vigenere`, `xor`, `ascii`, `tr`, `rev`, `strings`, `sha256sum`, `download`.
- Skills: a second view as constellations; a project gathers its skills in orbit. The list stays the default.
- Large section titles; the background dots gather into a symbol for each section and the logo at Contact.
- Gallery: dots form the year, details under each certificate, years in the strip, full-window viewer with zoom. The way in is a fan of real certificates.
- Timeline: moving across it reads one month at a time. NotiBac: a flash card to turn over.
- The hero words redraw the whole portrait as facets, characters or a network.
- Terminal `puzzle`: IMO 1959 Problem 1, tried with any number through Euclid's algorithm.
- Certificates open as images (PDF frames were blank in some browsers); the hero CV panel stays on screen.
- Journey is one four-year timeline (`Score.astro`, `src/lib/score.ts`) with a list version for phones and screen readers.
- Competitions grouped by event; the gallery holds all 12 certificates; projects show how they work.
- Terminal rewritten: line editing, completion, suggestions, French output, phone keys. Commands that returned invented output were removed.
- Contact details load only on request; Content-Security-Policy on every page; patched dependencies.
- `main.css` rewritten without the per-version override layers. three.js no longer loads on the main page unless `./head` is run.
- CI also runs typecheck, budgets and browser tests, and renders CV previews from the published PDFs.

## M0 — Foundation
- Initialized Astro (static output) + TypeScript strict project with EN/FR i18n routing (`/en/` and `/fr/`).
- Installed Fontsource self-hosted fonts (`@fontsource-variable/jetbrains-mono`, `@fontsource-variable/newsreader`), KaTeX, Zod, Vitest, Playwright, axe-core, and `@resvg/resvg-js`.
- Copied and renamed 12 verified certificates into `public/certs/` (identifying the 4 ALMO 2025 PDFs by their Arabic role text; excluded GCPC).
- Created Zod schema (`src/data/schema.ts`), identity & seed data (`src/data/identity.json`, `src/data/entries.json`, `src/data/puzzles.json`), and EN/FR translations (`src/data/i18n/en.json`, `fr.json`, `ui.en.json`, `ui.fr.json`).
- Enforced data integrity rules, evidence file existence checks, forbidden-term checks, and EN/FR key parity via `scripts/validate-data.ts` and Vitest (`src/data/__tests__/data.test.ts`).
- Added CI skeleton in `.github/workflows/ci.yml`.

## M1 — Man page (GUI)
- Implemented "Blueprint meets LaTeX terminal" design system (`src/styles/tokens.css`, `manpage.css`, `print.css`) with Light "paper" and Dark "blueprint ink" themes, 24px grid, logical CSS properties, and Fontsource self-hosted JetBrains Mono & Newsreader.
- Built shared view model (`src/lib/viewModel.ts`) and semantic pre-rendered man page (`src/components/ManPage.astro`) across `/en/` and `/fr/` plus root language redirect (`src/pages/index.astro`).
- Implemented sticky TOC, line-number gutter, status bar, role-filterable competition ledger, `[ copy email ]`, click-to-reveal `[ show phone ]` (base64-decoded client-side), and JSON-LD `Person` (`src/lib/seo.ts`).

## M2 — Shell core
- Built read-only virtual filesystem (`src/shell/vfs.ts`) generated from the shared view model, including grouped `competitions/`, `certs/`, `puzzles/`, and hidden `.secrets/`.
- Implemented tokenizer, flag parser, and Levenshtein command suggestion (`src/shell/parser.ts`).
- Implemented command registry (`src/shell/commands.ts`) with `--help`, Tab completion, `localStorage` history, `Ctrl+L` / `Ctrl+C`, streaming output with skip-on-key, clickable tokens, and mobile bottom-sheet pill row (`src/shell/drawer.ts`, `src/styles/shell.css`).
- Added Vitest unit tests (`src/shell/__tests__/shell.test.ts`).

## M3 — Mode switching and language
- Implemented `Cmd/Ctrl+K` command palette (`src/shell/palette.ts`) reusing the shell command registry and man-page sections with fuzzy search.
- Implemented View Transitions API mode switching (`src/scripts/app.ts`) with `prefers-reduced-motion` fallback, `~`/`/`/`Esc` keyboard shortcuts, lazy-loaded shell runtime (`src/shell/runtime.ts`), and EN/FR language toggle preserving hash, mode, and theme.

## M4 — Live Euclidean geometry
- Implemented pure TypeScript triangle geometry solver (`src/geometry/triangle.ts`) computing circumcircle, nine-point circle, Euler line, centroid, orthocenter, and circumcenter with draggable vertices and arrow-key keyboard control.
- Added stepped compass-and-straightedge load animation and fullscreen `geo` modal.
- Verified `r9 == R / 2` across 50 random triangles in `src/geometry/__tests__/triangle.test.ts`.

## M5 — Delight
- Implemented `neofetch` (with `src/data/ascii/neofetch.txt` and live uptime), `git log --career` ASCII branch graph, 3-hint-ladder classic math puzzles (`solve`, `hint`, `answer`, `reveal`), easter eggs (`sudo`, `rm -rf /`, `vim`, `emacs`, `coffee`, `42`, `man man`), and persistent 8-item discovery counter (`found`).

## M6 — CV pipeline
- Created LaTeX CV template (`cv/template.tex`) and generator (`scripts/generate-cv.ts`, `npm run cv`) producing `cv/cv.en.tex` and `cv/cv.fr.tex` from `entries.json` (`cv: true`) with `†` footnotes for `self-reported` claims.
- Added `/en/cv/` and `/fr/cv/` print fallback routes (`src/components/CvPrintPage.astro`).
- Wired `xu-cheng/latex-action@v3` in `.github/workflows/ci.yml`.

## M7 — Quality, accessibility, SEO, OG image
- Added `public/robots.txt`, `src/pages/sitemap.xml.ts`, and `scripts/generate-og.ts` (1200×630 `og-en.png` and `og-fr.png` via `@resvg/resvg-js`).
- Added performance budget checker (`scripts/check-budgets.ts`) verifying initial HTML+CSS+JS <= 120 KB gz and shell chunk <= 60 KB gz.
- Added Playwright E2E smoke tests, axe-core accessibility audit, and 390px/1440px theme screenshots (`tests/e2e/smoke.spec.ts`).

## M8 — Ship
- Completed `README.md` (single-source editing + GitHub Pages & Vercel/Render/Netlify deploy instructions) and `OPEN_QUESTIONS.md`.
