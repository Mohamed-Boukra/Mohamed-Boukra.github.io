# PROJECT_CONTEXT.md — `mohamed(1)` Portfolio Handoff

Generated: 2026-12-22  
Purpose: Complete technical handoff for external review (building on the earlier partial snapshot).

---

## 1. Repository Overview & Current State

### Directory Tree
(Excludes `node_modules/`, `dist/`, `.astro/`, `.git/`, `test-results/`, `playwright-report/`, `*.lock`, `package-lock.json`.)

```text
.github/
  workflows/
    ci.yml
cv/
  cv.en.tex
  cv.fr.tex
  template.tex
docs/
  CHANGELOG.md
  screenshots/
    desktop-1440-ink.png
    desktop-1440-paper.png
    mobile-390-ink.png
    mobile-390-paper.png
public/
  certs/
    almo-2025-coach.pdf
    almo-2025-committee.pdf
    almo-2025-corrector.pdf
    almo-2025-organizer.pdf
    aoa-2025-trainer.pdf
    emc-2023.pdf
    igo-2023.pdf
    naoi-2025-committee.pdf
    naoi-2025-invigilator.pdf
    ofm-2024.pdf
    ofm-2026-observer.png
    technocraft-2026.jpg
  Mohamed_Boukra_CV_en.pdf
  Mohamed_Boukra_CV_fr.pdf
  og-en.png
  og-fr.png
  robots.txt
scripts/
  check-budgets.ts
  generate-cv.ts
  generate-fallback-pdfs.ts
  generate-fr-review.ts
  generate-og.ts
  validate-data.ts
source-materials/
  afrah_project_brief.md
  ai_exam_scheduling_system_report.md
  ALMO Certifs (1).pdf
  ALMO Certifs (2).pdf
  ALMO Certifs (3).pdf
  ALMO Certifs.pdf
  Boukra Mohamed.png
  CV_math_training.pdf
  Diplome_-_ALG_-_Boukra_-_Participation.pdf
  Igo_certificat_Mohamed_Boukra.pdf
  Mohamed Boukra NAOI participation certaficate april 2025.pdf
  Mohamed BOUKRA.pdf
  Mohamed_Bokraa.pdf
  Mohamed_Boukra.jpg
  Mohamed_Boukra_CV.pdf
  Mohamed_Boukra_NAOI_invigilator_certaficate_april_2025.pdf
  ofm.png
  Profile.pdf
  README jiblim3ak.md
  README notibac.md
  technocraft_2026_bea_digital_kyc_brief.md
src/
  components/
    CvPrintPage.astro
    ManPage.astro
  data/
    __tests__/
      data.test.ts
    ascii/
      neofetch.txt
    i18n/
      en.json
      fr.json
      fr.review.json
      ui.en.json
      ui.fr.json
    entries.json
    identity.json
    puzzles.json
    schema.ts
  geometry/
    __tests__/
      triangle.test.ts
    triangle.ts
  layouts/
    BaseLayout.astro
  lib/
    career.ts
    data.ts
    format.ts
    seo.ts
    viewModel.ts
  pages/
    en/
      cv.astro
      index.astro
    fr/
      cv.astro
      index.astro
    index.astro
    sitemap.xml.ts
  scripts/
    app.ts
    gui.ts
  shell/
    __tests__/
      shell.test.ts
    commands.ts
    drawer.ts
    palette.ts
    parser.ts
    runtime.ts
    vfs.ts
  styles/
    manpage.css
    print.css
    shell.css
    tokens.css
  env.d.ts
tests/
  e2e/
    smoke.spec.ts
.gitignore
astro.config.mjs
code_snapshot.md
MASTER_PROMPT_portfolio.md
Mohamed_Boukra_CV_en.pdf
Mohamed_Boukra_CV_fr.pdf
OPEN_QUESTIONS.md
package.json
playwright.config.ts
README.md
tsconfig.json
vitest.config.ts
```

### Git State
`git status --short`:
```text
?? code_snapshot.md
```

`git log -n 10 --oneline`:
```text
fa5963c Update domain to mohamedboukra.cv
8e9ca50 Deploy portfolio
```

### Installed Toolchain Versions
- Node.js: `v22.19.0`
- npm: `10.9.3`
- LaTeX (`pdflatex`, `xelatex`, `tectonic`, `latexmk`): **Not installed** in the local Windows environment (`where.exe` returned exit code 1).

---

## 2. Live Verification (Read-Only / Build / Test Checks)

| Command | Status | Notes / Output |
|---|---|---|
| `npm run validate` (`tsx scripts/validate-data.ts`) | **PASS** | `Data validation passed: schema, EN/FR parity, evidence files, and integrity rules OK.` |
| `npm run lint` (`tsc --noEmit`) | **PASS** | Exit code 0, 0 TypeScript errors (TypeScript `7.0.2`). |
| `npm run typecheck` (`astro check && tsc --noEmit`) | **FAIL** | Exit code 1 from `astro check`: `[ERROR] [check] astro check does not currently support TypeScript 7.0. To continue using astro check, install TypeScript 6 instead.` |
| `npx eslint src/` | **FAIL** | Exit code 1: `ESLint couldn't find an eslint.config.* file.` (`eslint` is installed, no config file exists). |
| `npm test` (`vitest run`) | **PASS** | 3 test files, 12/12 tests passed (`triangle.test.ts` 2, `data.test.ts` 4, `shell.test.ts` 6). |
| `npm run build` | **PASS** | Ran `validate-data.ts`, `generate-fr-review.ts`, `generate-og.ts`, and `astro build` -> 5 static pages built (`/en/index.html`, `/fr/index.html`, `/en/cv/index.html`, `/fr/cv/index.html`, `/sitemap.xml`, `/index.html`). |
| `npx tsx scripts/check-budgets.ts` | **PASS** | Initial HTML (en): `20.48 KB gz`; Initial CSS: `5.97 KB gz`; `app.js`: `4.54 KB gz`; Total initial: `31.12 KB gz` (budget `<= 120 KB`). Lazy shell `runtime.js`: `9.52 KB gz` (budget `<= 60 KB`). |
| `npm run test:e2e` (`playwright test`) | **PASS** | 7/7 tests passed (no-JS EN/FR + phone redaction, EN/FR toggle preserving hash/shell, `~` + `ls` + Tab + `solve 1 -> hint -> answer 45`, GUI/CLI toggle + theme persistence, CV PDF HTTP 200 + `%PDF`, axe-core 0 serious/critical violations on `/en/` & `/fr/`, 390px/1440px screenshots). |

### CV PDF Status & Page Count
- Local LaTeX compilation (`pdflatex` / `xelatex`) is unavailable locally; `scripts/generate-cv.ts` generates `cv/cv.en.tex` and `cv/cv.fr.tex`, while CI compiles them via `xu-cheng/latex-action@v3`.
- The committed fallback PDFs (`public/Mohamed_Boukra_CV_en.pdf` = 108,167 bytes; `public/Mohamed_Boukra_CV_fr.pdf` = 108,665 bytes, rendered via Playwright from `/en/cv/` and `/fr/cv/`) are **2 pages each**.

---

## 3. Architecture & Feature Map

- **Routing, i18n, and Print/CV Views:**
  - `astro.config.mjs` configures static output (`site: 'https://mohamedboukra.cv'`) with `en` and `fr` locales (`prefixDefaultLocale: true`).
  - `src/pages/index.astro` is a lightweight root redirector checking `localStorage.getItem('lang')` then `navigator.language`, defaulting to `/en/`, while preserving `window.location.hash`.
  - `src/pages/en/index.astro` and `src/pages/fr/index.astro` render `BaseLayout.astro` + `ManPage.astro` and initialize `initApp(lang)` from `src/scripts/app.ts`.
  - `src/pages/en/cv.astro` and `src/pages/fr/cv.astro` render `CvPrintPage.astro` as A4 print-ready HTML fallbacks.
  - `src/lib/viewModel.ts` (`getViewModel`) and `src/lib/data.ts` (`getResolvedEntries`, `computeHeroStats`, `validateAllData`) drive both GUI rendering and the serialized `#shell-data` JSON payload embedded in `ManPage.astro`.

- **Interactive Shell (`src/shell/`):**
  - `src/scripts/app.ts` lazy-loads `src/shell/runtime.ts` (`initShellRuntime`) on first `~` / `` ` `` press, `Cmd/Ctrl+K`, `[ >_ CLI ]` click, or `sessionStorage.shellOpen === '1'`.
  - `src/shell/vfs.ts` (`buildVirtualFs`) constructs a read-only virtual filesystem (`about.md`, `education/`, `experience/`, `competitions/<role>/`, `projects/`, `skills.md`, `interests.md`, `contact.txt`, `certs/`, `puzzles/`, `.secrets/`).
  - `src/shell/parser.ts` tokenizes quoted strings, flags (`--key val`, `--flag`, `-abc`), and computes Levenshtein command suggestions (`findNearestCommand`).
  - `src/shell/commands.ts` (`createCommandRegistry`, `executeCommand`, `completeShellInput`) implements 30+ commands (`help`, `ls`, `cd`, `pwd`, `cat`, `tree`, `clear`, `whoami`, `neofetch`, `man`, `competitions`, `experience`, `projects`, `skills`, `contact`, `cv`, `open`, `theme`, `lang`, `gui`, `git log --career`, `geo`, `solve`, `hint`, `answer`, `reveal`, `history`, `echo`, `sudo`, `exit`, `found`), plus easter eggs (`rm -rf`, `vim`, `emacs`, `coffee`, `42`, `man man`) and the 8-item discovery tracker (`DISCOVERY_IDS`).
  - `src/shell/drawer.ts` mounts the Quake-style top drawer (desktop) / bottom sheet (mobile), `role="log"` + `aria-live="polite"`, `localStorage` command history, `Tab` autocomplete, `Ctrl+L`/`Ctrl+C`, streaming output (skippable on any key), and mobile quick-command pills.
  - `src/shell/palette.ts` mounts the `Cmd/Ctrl+K` fuzzy-search command palette over `SECTIONS` and `ui.shell.helpCommands`.

- **Live Euclidean Geometry (`src/geometry/triangle.ts`):**
  - `computeTriangleGeometry(A, B, C)` computes circumcenter `O`, circumradius `R`, centroid `G`, orthocenter `H`, nine-point center `N = midpoint(O, H)`, nine-point radius `r9 = R / 2`, and side midpoints `Ma, Mb, Mc`.
  - `mountTriangleSvg` renders the SVG construction in the hero (`#hero-geo-svg`) and fullscreen `geo` modal (`src/shell/runtime.ts`), supporting pointer dragging and keyboard arrow keys (`Shift` for 12px steps) on vertices `A, B, C`, a stepped ~2.4s compass-and-straightedge reveal (disabled under `prefers-reduced-motion`), and live `R` / `R/2` readout.

- **Styling, Themes, Responsive Layout, Print CSS (`src/styles/`):**
  - `tokens.css`: Light `"paper"` (`#F4F2EC`, accent `#0B6E55`) and Dark `"blueprint ink"` (`#0B1018`, accent `#F2B33D`) CSS custom properties + WCAG AA terminal tokens.
  - `manpage.css`: 24px blueprint grid background, sticky top bar, collapsible mobile-top / desktop-left TOC, line-number gutter, role-filterable competition ledger, and fixed bottom status bar using logical CSS properties (`margin-inline`, `padding-inline`, `inset-block-*`).
  - `shell.css`: Drawer slide transitions, command palette modal, and fullscreen geometry modal.
  - `print.css`: Strips chrome/modals/gutter and prints clean black-on-white pages.

- **CI/CD & Deployment (`.github/workflows/ci.yml`, `public/`):**
  - On push/PR to `main`: `npm ci` -> `npm run validate` -> `npm run cv` -> `xu-cheng/latex-action@v3` (`working_directory: cv`, `root_file: cv.en.tex, cv.fr.tex`) -> copies PDFs to `public/Mohamed_Boukra_CV_{en,fr}.pdf` -> `npm run lint` -> `npm test` -> `npm run build` -> uploads `dist` artifact and deploys to GitHub Pages (`actions/deploy-pages@v4`).
  - Note: No `public/CNAME` file is currently present despite `site: 'https://mohamedboukra.cv'`.

---

## 4. Audit Against `MASTER_PROMPT_portfolio.md` & `OPEN_QUESTIONS.md`

### Implemented Requirements
- Astro static build + TypeScript strict + hand-written CSS with custom properties (no Tailwind/UI framework).
- Full man page pre-rendered in `/en/` and `/fr/` with zero JS required; root `/` redirects based on saved language or `navigator.language`.
- Self-hosted Fontsource fonts (`@fontsource-variable/jetbrains-mono`, `@fontsource-variable/newsreader`), no runtime Google Fonts, no analytics/cookies.
- All 11 man-page sections in exact order with localized French headings (`NOM`, `SYNOPSIS`, `DESCRIPTION`, `FORMATION`, `EXPÉRIENCE`, `COMPÉTITIONS`, `PROJETS`, `COMPÉTENCES`, `CENTRES D'INTÉRÊT`, `VOIR AUSSI`, `AUTEUR`).
- Role-filterable competition ledger with localized role tags and verified certificate links in `public/certs/` (GCPC excluded).
- Phone number stored base64-encoded in `identity.json`, click-to-reveal in GUI (`[ show phone ]`), absent from static HTML and JSON-LD.
- Shell (`~`, `` ` ``, `[ >_ CLI ]`), `Cmd/Ctrl+K` palette, virtual FS, `neofetch`, `git log --career`, 3-hint-ladder puzzles, easter eggs, discovery counter (`found`).
- Live Euclidean geometry with draggable + keyboard-accessible vertices and `r9 === R/2` unit test.
- LaTeX CV generation (`cv/template.tex`, `scripts/generate-cv.ts`) + `/en/cv/` and `/fr/cv/` print fallbacks + CI `latex-action`.
- OG images (`og-en.png`, `og-fr.png`), `sitemap.xml`, `robots.txt`, JSON-LD `Person` (verified entries only), axe-core 0 serious/critical violations, performance budgets well under limits (31.12 KB gz initial / 9.52 KB gz shell).

### Partially Implemented, Drifting, or Contradictory
1. **Domain mismatch (`mohamedboukra.cv` vs `mohamed-boukra.github.io`):**
   - Commit `fa5963c` updated `astro.config.mjs`, `identity.json`, `BaseLayout.astro`, `pages/*`, `robots.txt`, `README.md`, and `cv/*.tex` to `https://mohamedboukra.cv`.
   - `MASTER_PROMPT_portfolio.md` (Section 3) and `OPEN_QUESTIONS.md` (Section 1) still reference `https://mohamed-boukra.github.io/`, and there is no `public/CNAME` file.
2. **KaTeX unused:**
   - `katex` and `@types/katex` are installed in `package.json`, and `puzzles.json` contains `statementKatex` / `solutionKatex`, but `katex` is never imported or rendered anywhere in `src/`.
3. **View Transitions shared-element morph:**
   - `ManPage.astro` sets `data-vt="..."` attributes and `app.ts` calls `document.startViewTransition(...)`, but no CSS `view-transition-name` rules exist in `src/styles/`, so transitions are plain crossfades rather than element morphs.
4. **Dev-mode `[?]` badge for `needs-details`:**
   - `MASTER_PROMPT_portfolio.md` Section 8 rule 3 states `dev shows a [?] badge` for `needs-details`; `ManPage.astro` calls `getResolvedEntries(lang)` without `includeNeedsDetails: import.meta.env.DEV`, so `needs-details` items are hidden in dev too.
5. **CV header QR code:**
   - `MASTER_PROMPT_portfolio.md` Section 9 specifies `site URL + small QR code` in the CV header; `cv/template.tex` and `CvPrintPage.astro` include the site URL without a QR code.

### `OPEN_QUESTIONS.md` Status
- **Custom domain (`[CONFIRM]`):** Resolved in code by commit `fa5963c` (`https://mohamedboukra.cv`), but `OPEN_QUESTIONS.md` text is stale and `public/CNAME` is missing.
- **Excluded GitHub repos, `Flask`/`PHP` skills, `library-management` (`needs-details`), `naoi-2025-organizer-tester` (`needs-details`), `self-reported` claims, French proofreading (`fr.review.json`), local LaTeX absence:** All remain open / unchanged as documented in `OPEN_QUESTIONS.md`.

### Bugs, Dead Code, Lint/A11y/Print Gaps
- `npm run typecheck` (`astro check && tsc --noEmit`) fails because `astro check` does not support TypeScript `7.0.2`.
- `npx eslint src/` fails because `eslint.config.*` is missing (`"lint"` in `package.json` only runs `tsc --noEmit`).
- Duplicate PDFs (`Mohamed_Boukra_CV_en.pdf`, `Mohamed_Boukra_CV_fr.pdf`) exist at the repo root in addition to `public/`.
- Untracked `code_snapshot.md` exists in the repo root.
- `src/shell/commands.ts` line 326 has `if (parsed.flags['download'] || true)` (dead condition; `cv` always opens the PDF).
- `src/styles/manpage.css` line 183 has `.man-section:last-of-type { border-block-end: 0; }` (fine, though `see-also`/`author` are all `<section>`).

---

## 5. Complete Source of Files Missing From the Previous Snapshot

*(Note: To keep `PROJECT_CONTEXT.md` under ~120 KB as requested, the three largest files—`src/data/i18n/fr.review.json` [28.5 KB], `src/shell/commands.ts` [25.6 KB], and `src/styles/manpage.css` [15.0 KB]—are listed at the end for `PROJECT_CONTEXT_PART2.md`. All other requested files are included verbatim below.)*

### `src/data/identity.json` (updated in commit `fa5963c`)
```json
{
  "name": "Mohamed Boukra",
  "nameAr": "محمد بوكرع",
  "handle": "mohamed",
  "location": {
    "en": "Algiers (Bordj El Bahri), Algeria",
    "fr": "Alger (Bordj El Bahri), Algérie"
  },
  "email": "mohamed.boukra@ensia.edu.dz",
  "phoneB64": "KzIxMyA3ODAgMzggMjggOTY=",
  "phoneLocalB64": "MDc4MDM4Mjg5Ng==",
  "github": "https://github.com/Mohamed-Boukra",
  "linkedin": "https://www.linkedin.com/in/mohamed-boukra-03946a361/",
  "siteUrl": "https://mohamedboukra.cv",
  "olympiadStart": "2023-02",
  "languagesSpoken": {
    "en": [
      { "name": "Arabic", "level": "Native" },
      { "name": "English", "level": "Proficient" },
      { "name": "French", "level": "Proficient" }
    ],
    "fr": [
      { "name": "Arabe", "level": "Langue maternelle" },
      { "name": "Anglais", "level": "Courant" },
      { "name": "Français", "level": "Courant" }
    ]
  },
  "skills": {
    "languages": ["C++", "Python", "Dart", "JavaScript", "HTML", "CSS", "Kotlin (Android native, via NotiBac)"],
    "mobileAndBackend": ["Flutter", "Firebase", "FastAPI"],
    "tools": ["Git", "Linux (CLI)", "LaTeX", "Qt", "Tailwind CSS"],
    "systems": ["RISC-V"],
    "familiar": ["Docker"]
  },
  "interests": {
    "en": [
      "Competitive chess",
      "Philosophy, especially logic and reasoning",
      "Hiking",
      "AI and mathematical puzzles"
    ],
    "fr": [
      "Échecs en compétition",
      "Philosophie, en particulier la logique et le raisonnement",
      "Randonnée",
      "IA et énigmes mathématiques"
    ]
  }
}
```

### `src/lib/career.ts`
```ts
import type { Locale, ResolvedEntry, UiStrings } from './data';
import { shortHash } from './format';

export interface SectionMeta {
  id: string;
  key: keyof UiStrings['sections'];
  line: number;
}

export const SECTIONS: SectionMeta[] = [
  { id: 'name', key: 'name', line: 1 },
  { id: 'synopsis', key: 'synopsis', line: 14 },
  { id: 'description', key: 'description', line: 20 },
  { id: 'education', key: 'education', line: 34 },
  { id: 'experience', key: 'experience', line: 48 },
  { id: 'competitions', key: 'competitions', line: 84 },
  { id: 'projects', key: 'projects', line: 118 },
  { id: 'skills', key: 'skills', line: 172 },
  { id: 'interests', key: 'interests', line: 194 },
  { id: 'see-also', key: 'seeAlso', line: 204 },
  { id: 'author', key: 'author', line: 214 },
];

export function sortReverseChrono(a: ResolvedEntry, b: ResolvedEntry): number {
  const endA = a.end === 'present' ? '9999-99' : (a.end ?? a.start ?? '0000');
  const endB = b.end === 'present' ? '9999-99' : (b.end ?? b.start ?? '0000');
  if (endA !== endB) return endB.localeCompare(endA);
  const startA = a.start ?? '0000';
  const startB = b.start ?? '0000';
  return startB.localeCompare(startA);
}

export function buildCareerGitLog(entries: ResolvedEntry[], lang: Locale): string[] {
  const career = entries
    .filter((e) => e.kind === 'education' || e.kind === 'experience' || e.kind === 'competition')
    .sort(sortReverseChrono);

  const lines: string[] = [];
  for (const e of career) {
    const hash = shortHash(e.id);
    const date = e.start ?? '----';
    let graph = '*   ';
    let branch = '';
    if (e.kind === 'education') {
      graph = '*   ';
      branch = '(main) ';
    } else if (e.kind === 'competition') {
      graph = '| * ';
      branch = '(olympiad) ';
    } else if (e.roles && e.roles.length > 1) {
      graph = '|\\| ';
      branch = '(coaching, olympiad) ';
    } else {
      graph = '| * ';
      branch = '(coaching) ';
    }
    const statusTag = e.status === 'self-reported' ? ` [${lang === 'fr' ? 'déclaré' : 'self-reported'}]` : '';
    lines.push(`${graph}${hash} ${date.padEnd(7)} ${branch}${e.text.title}${statusTag}`);
  }
  return lines;
}
```

### `src/lib/data.ts`
```ts
import fs from 'node:fs';
import path from 'node:path';
import entriesRaw from '../data/entries.json';
import identityRaw from '../data/identity.json';
import puzzlesRaw from '../data/puzzles.json';
import enRaw from '../data/i18n/en.json';
import frRaw from '../data/i18n/fr.json';
import uiEnRaw from '../data/i18n/ui.en.json';
import uiFrRaw from '../data/i18n/ui.fr.json';
import {
  EntriesFileSchema,
  EntryTextsMapSchema,
  IdentitySchema,
  PuzzlesFileSchema,
  FORBIDDEN_TERMS,
  type Entry,
  type EntryText,
  type Identity,
  type Puzzle,
  type Role,
} from '../data/schema';

export type Locale = 'en' | 'fr';
export type UiStrings = typeof uiEnRaw;

export interface ResolvedEntry extends Entry {
  text: EntryText;
  resolvedEvidence: string[];
}

export interface HeroStats {
  certsCount: number;
  rolesCount: number;
  yearsActive: number;
  editionsServed: number;
}

const PUBLIC_DIR = path.resolve(process.cwd(), 'public');

export function fileExistsInPublic(relPath: string): boolean {
  const clean = relPath.replace(/^\/+/, '');
  return fs.existsSync(path.join(PUBLIC_DIR, clean));
}

export function getIdentity(): Identity {
  return IdentitySchema.parse(identityRaw);
}

export function getEntries(): Entry[] {
  return EntriesFileSchema.parse(entriesRaw);
}

export function getEntryTexts(lang: Locale): Record<string, EntryText> {
  const raw = lang === 'fr' ? frRaw : enRaw;
  return EntryTextsMapSchema.parse(raw);
}

export function getUi(lang: Locale): UiStrings {
  return (lang === 'fr' ? uiFrRaw : uiEnRaw) as UiStrings;
}

export function getPuzzles(): Puzzle[] {
  return PuzzlesFileSchema.parse(puzzlesRaw);
}

export function getResolvedEntries(
  lang: Locale,
  options: { includeNeedsDetails?: boolean } = {}
): ResolvedEntry[] {
  const entries = getEntries();
  const texts = getEntryTexts(lang);
  const includeNeedsDetails = options.includeNeedsDetails ?? false;

  return entries
    .filter((e) => includeNeedsDetails || e.status !== 'needs-details')
    .map((entry) => {
      const text = texts[entry.id];
      if (!text) {
        throw new Error(`Missing ${lang} translation for entry id "${entry.id}"`);
      }
      const resolvedEvidence: string[] = [];
      for (const ev of entry.evidence ?? []) {
        if (fileExistsInPublic(ev)) {
          resolvedEvidence.push(`/${ev.replace(/^\/+/, '')}`);
        }
      }
      if (entry.evidenceSlot && fileExistsInPublic(entry.evidenceSlot)) {
        resolvedEvidence.push(`/${entry.evidenceSlot.replace(/^\/+/, '')}`);
      }
      return {
        ...entry,
        text,
        resolvedEvidence,
      };
    });
}

export function computeHeroStats(now: Date = new Date()): HeroStats {
  const entries = getEntries().filter((e) => e.status === 'verified');
  const identity = getIdentity();

  const certSet = new Set<string>();
  const roleSet = new Set<Role>();
  const editionSet = new Set<string>();

  for (const e of entries) {
    for (const ev of e.evidence ?? []) {
      if (fileExistsInPublic(ev)) {
        certSet.add(ev);
      }
    }
    if (e.role) roleSet.add(e.role);
    for (const r of e.roles ?? []) {
      roleSet.add(r);
    }
    if (
      e.editionYear &&
      (e.kind === 'competition' || e.kind === 'experience') &&
      (e.role !== 'contestant' || (e.roles && e.roles.some((r) => r !== 'contestant')))
    ) {
      editionSet.add(`${e.org}-${e.editionYear}`);
    }
  }

  const [startYearStr, startMonthStr] = identity.olympiadStart.split('-');
  const startYear = Number(startYearStr);
  const startMonth = Number(startMonthStr);
  const months = (now.getFullYear() - startYear) * 12 + (now.getMonth() + 1 - startMonth);
  const yearsActive = Math.max(1, Math.floor(months / 12));

  return {
    certsCount: certSet.size,
    rolesCount: roleSet.size,
    yearsActive,
    editionsServed: editionSet.size,
  };
}

export function formatYearMonth(value: string | undefined, lang: Locale): string {
  if (!value) return '';
  if (value === 'present') {
    return lang === 'fr' ? 'présent' : 'present';
  }
  if (/^\d{4}$/.test(value)) {
    return value;
  }
  const match = /^(\d{4})-(\d{2})$/.exec(value);
  if (!match) return value;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const date = new Date(Date.UTC(year, month - 1, 1));
  return new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-US', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function formatDateRange(start: string | undefined, end: string | undefined, lang: Locale): string {
  if (!start && !end) return '';
  const s = formatYearMonth(start, lang);
  const e = formatYearMonth(end, lang);
  if (s && e && s !== e) return `${s} – ${e}`;
  return s || e;
}

export function validateAllData(): string[] {
  const errors: string[] = [];
  const entries = getEntries();
  const en = getEntryTexts('en');
  const fr = getEntryTexts('fr');
  getIdentity();
  getPuzzles();

  const ids = new Set<string>();
  for (const e of entries) {
    if (ids.has(e.id)) {
      errors.push(`Duplicate entry id: ${e.id}`);
    }
    ids.add(e.id);
    if (!en[e.id]) errors.push(`Missing EN text for entry: ${e.id}`);
    if (!fr[e.id]) errors.push(`Missing FR text for entry: ${e.id}`);

    for (const ev of e.evidence ?? []) {
      if (!fileExistsInPublic(ev)) {
        errors.push(`Missing evidence file in public/: ${ev} (entry ${e.id})`);
      }
    }
  }

  for (const key of Object.keys(en)) {
    if (!ids.has(key)) errors.push(`Orphan EN text key: ${key}`);
  }
  for (const key of Object.keys(fr)) {
    if (!ids.has(key)) errors.push(`Orphan FR text key: ${key}`);
  }

  // UI key parity
  const collectKeys = (obj: Record<string, unknown>, prefix = ''): string[] => {
    const out: string[] = [];
    for (const [k, v] of Object.entries(obj)) {
      const p = prefix ? `${prefix}.${k}` : k;
      if (v && typeof v === 'object' && !Array.isArray(v)) {
        out.push(...collectKeys(v as Record<string, unknown>, p));
      } else {
        out.push(p);
      }
    }
    return out;
  };
  const enUiKeys = new Set(collectKeys(uiEnRaw as Record<string, unknown>));
  const frUiKeys = new Set(collectKeys(uiFrRaw as Record<string, unknown>));
  for (const k of enUiKeys) {
    if (!frUiKeys.has(k)) errors.push(`UI key missing in ui.fr.json: ${k}`);
  }
  for (const k of frUiKeys) {
    if (!enUiKeys.has(k)) errors.push(`UI key missing in ui.en.json: ${k}`);
  }

  // Forbidden terms check across data files
  const serialized = JSON.stringify({ entries, en, fr, identity: identityRaw }).toLowerCase();
  for (const term of FORBIDDEN_TERMS) {
    if (serialized.includes(term.toLowerCase())) {
      errors.push(`Forbidden term found in data: "${term}"`);
    }
  }

  return errors;
}
```

### `src/lib/format.ts`
```ts
export type Locale = 'en' | 'fr';

export function formatYearMonth(value: string | undefined, lang: Locale): string {
  if (!value) return '';
  if (value === 'present') {
    return lang === 'fr' ? 'présent' : 'present';
  }
  if (/^\d{4}$/.test(value)) {
    return value;
  }
  const match = /^(\d{4})-(\d{2})$/.exec(value);
  if (!match) return value;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const date = new Date(Date.UTC(year, month - 1, 1));
  return new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-US', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function formatDateRange(start: string | undefined, end: string | undefined, lang: Locale): string {
  if (!start && !end) return '';
  const s = formatYearMonth(start, lang);
  const e = formatYearMonth(end, lang);
  if (s && e && s !== e) return `${s} – ${e}`;
  return s || e;
}

export function shortHash(id: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < id.length; i++) {
    h ^= id.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(7, '0').slice(0, 7);
}
```

### `src/lib/seo.ts`
```ts
import { getIdentity, getResolvedEntries, getUi, type Locale } from './data';

export function buildPersonJsonLd(lang: Locale, siteUrl: string): string {
  const identity = getIdentity();
  const ui = getUi(lang);
  const verifiedEntries = getResolvedEntries(lang).filter((e) => e.status === 'verified');

  const affiliations = Array.from(
    new Set(
      verifiedEntries
        .filter((e) => e.kind === 'education' || e.kind === 'experience')
        .map((e) => e.org)
    )
  ).map((name) => ({
    '@type': 'Organization',
    name,
  }));

  const data = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: identity.name,
    alternateName: identity.nameAr,
    url: `${siteUrl.replace(/\/$/, '')}/${lang}/`,
    email: `mailto:${identity.email}`,
    inLanguage: lang,
    description: ui.meta.description,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Algiers',
      addressCountry: 'DZ',
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'École Nationale Supérieure en Intelligence Artificielle (ENSIA)',
    },
    affiliation: affiliations,
    sameAs: [identity.github, identity.linkedin],
    knowsLanguage: identity.languagesSpoken[lang].map((l) => l.name),
  };

  return JSON.stringify(data);
}
```

### `src/lib/viewModel.ts`
```ts
import {
  getResolvedEntries,
  getIdentity,
  getUi,
  computeHeroStats,
  type Locale,
  type ResolvedEntry,
  type HeroStats,
  type UiStrings,
} from './data';
import { formatDateRange } from './format';
import { SECTIONS, sortReverseChrono, buildCareerGitLog, type SectionMeta } from './career';
import type { Identity, Role } from '../data/schema';

export { SECTIONS, buildCareerGitLog, type SectionMeta };

export interface PortfolioViewModel {
  lang: Locale;
  ui: UiStrings;
  identity: Identity;
  stats: HeroStats;
  education: ResolvedEntry[];
  experience: ResolvedEntry[];
  competitions: ResolvedEntry[];
  competitionRoles: Role[];
  projectsFeatured: ResolvedEntry[];
  projectsCommunity: ResolvedEntry[];
  projectsRepos: ResolvedEntry[];
  careerGitLog: string[];
}

export function getViewModel(lang: Locale): PortfolioViewModel {
  const ui = getUi(lang);
  const identity = getIdentity();
  const entries = getResolvedEntries(lang);
  const stats = computeHeroStats();

  const education = entries.filter((e) => e.kind === 'education').sort(sortReverseChrono);
  const experience = entries.filter((e) => e.kind === 'experience').sort(sortReverseChrono);
  const competitions = entries.filter((e) => e.kind === 'competition').sort(sortReverseChrono);

  const roleSet = new Set<Role>();
  for (const c of competitions) {
    if (c.role) roleSet.add(c.role);
  }
  const competitionRoles = Array.from(roleSet);

  const projectsFeatured = entries.filter((e) => e.kind === 'project' && e.featured);
  const projectsCommunity = entries.filter((e) => e.kind === 'community');
  const projectsRepos = entries.filter((e) => e.kind === 'repo');
  const careerGitLog = buildCareerGitLog(entries, lang);

  return {
    lang,
    ui,
    identity,
    stats,
    education,
    experience,
    competitions,
    competitionRoles,
    projectsFeatured,
    projectsCommunity,
    projectsRepos,
    careerGitLog,
  };
}

export function formatEntryDate(entry: ResolvedEntry, lang: Locale): string {
  return formatDateRange(entry.start, entry.end, lang);
}
```

### `src/shell/parser.ts`
```ts
export interface ParsedCommand {
  raw: string;
  cmd: string;
  args: string[];
  flags: Record<string, string | boolean>;
}

export function tokenize(input: string): string[] {
  const tokens: string[] = [];
  let current = '';
  let quote: '"' | "'" | null = null;

  for (let i = 0; i < input.length; i++) {
    const ch = input.charAt(i);
    if (quote) {
      if (ch === quote) {
        quote = null;
      } else {
        current += ch;
      }
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      continue;
    }
    if (/\s/.test(ch)) {
      if (current.length > 0) {
        tokens.push(current);
        current = '';
      }
      continue;
    }
    current += ch;
  }

  if (current.length > 0) {
    tokens.push(current);
  }
  return tokens;
}

export function parseCommand(input: string): ParsedCommand {
  const raw = input.trim();
  const tokens = tokenize(raw);
  const cmd = (tokens[0] ?? '').toLowerCase();
  const args: string[] = [];
  const flags: Record<string, string | boolean> = {};

  for (let i = 1; i < tokens.length; i++) {
    const tok = tokens[i]!;
    if (tok.startsWith('--')) {
      const eq = tok.indexOf('=');
      if (eq !== -1) {
        flags[tok.slice(2, eq)] = tok.slice(eq + 1);
      } else {
        const key = tok.slice(2);
        const next = tokens[i + 1];
        if (next && !next.startsWith('-')) {
          flags[key] = next;
          i++;
        } else {
          flags[key] = true;
        }
      }
    } else if (tok.startsWith('-') && tok.length > 1) {
      for (const ch of tok.slice(1)) {
        flags[ch] = true;
      }
    } else {
      args.push(tok);
    }
  }

  return { raw, cmd, args, flags };
}

export function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp: number[] = Array.from({ length: n + 1 }, (_, j) => j);

  for (let i = 1; i <= m; i++) {
    let prev = i - 1;
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const temp = dp[j]!;
      if (a.charCodeAt(i - 1) === b.charCodeAt(j - 1)) {
        dp[j] = prev;
      } else {
        dp[j] = 1 + Math.min(prev, dp[j]!, dp[j - 1]!);
      }
      prev = temp;
    }
  }
  return dp[n]!;
}

export function findNearestCommand(input: string, candidates: string[]): string | null {
  let best: string | null = null;
  let bestDist = Infinity;
  for (const c of candidates) {
    const d = levenshtein(input, c);
    if (d < bestDist) {
      bestDist = d;
      best = c;
    }
  }
  return bestDist <= 3 ? best : null;
}
```

### `src/shell/vfs.ts`
```ts
import type { Identity, Puzzle, Role } from '../data/schema';
import type { Locale, ResolvedEntry, UiStrings } from '../lib/data';
import { formatDateRange } from '../lib/format';

export interface VfsNode {
  name: string;
  type: 'dir' | 'file';
  hidden?: boolean;
  content?: string;
  openUrl?: string;
  children?: Map<string, VfsNode>;
}

export interface VfsDataInput {
  lang: Locale;
  ui: UiStrings;
  identity: Identity;
  entries: ResolvedEntry[];
  puzzles: Puzzle[];
  phoneDecoded: string;
}

function makeDir(name: string, hidden = false): VfsNode {
  return { name, type: 'dir', hidden, children: new Map() };
}

function makeFile(name: string, content: string, openUrl?: string, hidden = false): VfsNode {
  return { name, type: 'file', hidden, content, openUrl };
}

function formatEntryMd(entry: ResolvedEntry, ui: UiStrings, lang: Locale): string {
  const lines: string[] = [];
  const date = formatDateRange(entry.start, entry.end, lang);
  lines.push(`# ${entry.text.title}`);
  if (entry.org) lines.push(`${entry.org}${entry.location ? ` · ${entry.location}` : ''}`);
  if (date) lines.push(`Date: ${date}`);
  if (entry.role) lines.push(`Role: [${ui.roles[entry.role]}]`);
  if (entry.status === 'self-reported') lines.push(`Status: [${ui.labels.selfReported}]`);
  if (entry.text.highlight) {
    lines.push(
      `Highlight: ${entry.text.highlight}${entry.highlightStatus === 'self-reported' ? ` [${ui.labels.selfReported}]` : ''}`
    );
  }
  lines.push('');
  lines.push(entry.text.summary);
  if (entry.text.bullets?.length) {
    lines.push('');
    for (const b of entry.text.bullets) {
      if (typeof b === 'string') {
        lines.push(`- ${b}`);
      } else {
        const tag = b.status === 'self-reported' ? ` [${ui.labels.selfReported}]` : '';
        lines.push(`- ${b.text}${tag}`);
      }
    }
  }
  if (entry.tags?.length) {
    lines.push('');
    lines.push(`Tags: ${entry.tags.join(', ')}`);
  }
  if (entry.resolvedEvidence.length) {
    lines.push('');
    lines.push(`Certificates: ${entry.resolvedEvidence.join(', ')}`);
  }
  if (entry.links?.length) {
    lines.push('');
    for (const l of entry.links) {
      lines.push(`${l.label}: ${l.url}`);
    }
  }
  return lines.join('\n');
}

export function buildVirtualFs(data: VfsDataInput): VfsNode {
  const { lang, ui, identity, entries, puzzles, phoneDecoded } = data;
  const root = makeDir('~');

  // about.md
  const aboutContent = [
    `# ${ui.hero.tagline}`,
    `${identity.name} (${identity.nameAr}) — ${identity.location[lang]}`,
    '',
    ...ui.description,
  ].join('\n');
  root.children!.set('about.md', makeFile('about.md', aboutContent));

  // education/
  const eduDir = makeDir('education');
  for (const e of entries.filter((x) => x.kind === 'education')) {
    eduDir.children!.set(`${e.id}.md`, makeFile(`${e.id}.md`, formatEntryMd(e, ui, lang)));
  }
  root.children!.set('education', eduDir);

  // experience/
  const expDir = makeDir('experience');
  for (const e of entries.filter((x) => x.kind === 'experience')) {
    expDir.children!.set(`${e.id}.md`, makeFile(`${e.id}.md`, formatEntryMd(e, ui, lang)));
  }
  root.children!.set('experience', expDir);

  // competitions/ grouped by role
  const compDir = makeDir('competitions');
  for (const e of entries.filter((x) => x.kind === 'competition')) {
    const roleName: Role = e.role ?? 'contestant';
    let roleDir = compDir.children!.get(roleName);
    if (!roleDir) {
      roleDir = makeDir(roleName);
      compDir.children!.set(roleName, roleDir);
    }
    roleDir.children!.set(`${e.id}.md`, makeFile(`${e.id}.md`, formatEntryMd(e, ui, lang)));
  }
  root.children!.set('competitions', compDir);

  // projects/
  const projDir = makeDir('projects');
  for (const e of entries.filter((x) => x.kind === 'project' && x.featured)) {
    projDir.children!.set(`${e.id}.md`, makeFile(`${e.id}.md`, formatEntryMd(e, ui, lang)));
  }
  root.children!.set('projects', projDir);

  // skills.md
  const skillsContent = [
    `# ${ui.sections.skills}`,
    `${ui.labels.skillGroups.languages}: ${identity.skills.languages.join(', ')}`,
    `${ui.labels.skillGroups.mobileAndBackend}: ${identity.skills.mobileAndBackend.join(', ')}`,
    `${ui.labels.skillGroups.tools}: ${identity.skills.tools.join(', ')}`,
    `${ui.labels.skillGroups.systems}: ${identity.skills.systems.join(', ')}`,
    `${ui.labels.skillGroups.familiar}: ${identity.skills.familiar.join(', ')}`,
  ].join('\n');
  root.children!.set('skills.md', makeFile('skills.md', skillsContent));

  // interests.md
  const interestsContent = [`# ${ui.sections.interests}`, ...identity.interests[lang].map((i) => `- ${i}`)].join('\n');
  root.children!.set('interests.md', makeFile('interests.md', interestsContent));

  // contact.txt
  const contactContent = [
    `${identity.name} (${identity.nameAr})`,
    `${ui.labels.locationLabel}: ${identity.location[lang]}`,
    `${ui.labels.emailLabel}: ${identity.email}`,
    `${ui.labels.phoneLabel}: ${phoneDecoded}`,
    `GitHub: ${identity.github}`,
    `LinkedIn: ${identity.linkedin}`,
  ].join('\n');
  root.children!.set('contact.txt', makeFile('contact.txt', contactContent));

  // certs/
  const certsDir = makeDir('certs');
  for (const e of entries) {
    for (const url of e.resolvedEvidence) {
      const fileName = url.replace(/^\/certs\//, '');
      if (!certsDir.children!.has(fileName)) {
        certsDir.children!.set(
          fileName,
          makeFile(fileName, `${e.text.title}\nFile: ${url}\nRun: open ${fileName}`, url)
        );
      }
    }
  }
  root.children!.set('certs', certsDir);

  // puzzles/
  const puzzlesDir = makeDir('puzzles');
  for (const p of puzzles) {
    const loc = p[lang];
    const pName = `puzzle-${p.id}.md`;
    puzzlesDir.children!.set(
      pName,
      makeFile(pName, `# ${loc.title} (source: ${p.source})\n\n${loc.statement}\n\nRun: solve ${p.id}`)
    );
  }
  root.children!.set('puzzles', puzzlesDir);

  // .secrets/
  const secretsDir = makeDir('.secrets', true);
  secretsDir.children!.set('.man-man', makeFile('.man-man', ui.shell.easterEggs.manMan, undefined, true));
  secretsDir.children!.set(
    '.coach-note',
    makeFile(
      '.coach-note',
      lang === 'fr'
        ? 'Note secrète : essayez `solve 1`, `solve 2`, `solve 3`, `neofetch`, `git log --career`, et `geo`.'
        : 'Secret note: try `solve 1`, `solve 2`, `solve 3`, `neofetch`, `git log --career`, and `geo`.',
      undefined,
      true
    )
  );
  root.children!.set('.secrets', secretsDir);

  return root;
}

export function normalizePath(cwd: string, target: string): string[] {
  const base = target.startsWith('~') || target.startsWith('/')
    ? []
    : cwd === '~'
      ? []
      : cwd.replace(/^~\/?/, '').split('/').filter(Boolean);

  const raw = target.replace(/^~\/?/, '').replace(/^\/+/, '');
  const parts = raw.split('/').filter(Boolean);

  for (const part of parts) {
    if (part === '.') continue;
    if (part === '..') {
      base.pop();
    } else {
      base.push(part);
    }
  }
  return base;
}

export function resolveVfsPath(root: VfsNode, cwd: string, target = '.'): { node: VfsNode | null; pathStr: string } {
  if (target === '~' || target === '/') {
    return { node: root, pathStr: '~' };
  }
  const segments = normalizePath(cwd, target);
  let curr: VfsNode = root;
  for (const seg of segments) {
    if (curr.type !== 'dir' || !curr.children) {
      return { node: null, pathStr: `~/${segments.join('/')}` };
    }
    const next = curr.children.get(seg);
    if (!next) {
      return { node: null, pathStr: `~/${segments.join('/')}` };
    }
    curr = next;
  }
  const pathStr = segments.length === 0 ? '~' : `~/${segments.join('/')}`;
  return { node: curr, pathStr };
}

export function listDir(node: VfsNode, showHidden: boolean): VfsNode[] {
  if (node.type !== 'dir' || !node.children) return [];
  return Array.from(node.children.values())
    .filter((child) => showHidden || !child.hidden)
    .sort((a, b) => {
      if (a.type !== b.type) return a.type === 'dir' ? -1 : 1;
      return a.name.localeCompare(b.name);
    });
}

export function renderTree(node: VfsNode, prefix = '', showHidden = false): string[] {
  const children = listDir(node, showHidden);
  const lines: string[] = [];
  children.forEach((child, idx) => {
    const isLast = idx === children.length - 1;
    const branch = isLast ? '└── ' : '├── ';
    const label = child.type === 'dir' ? `${child.name}/` : child.name;
    lines.push(`${prefix}${branch}${label}`);
    if (child.type === 'dir') {
      const nextPrefix = prefix + (isLast ? '    ' : '│   ');
      lines.push(...renderTree(child, nextPrefix, showHidden));
    }
  });
  return lines;
}
```

### `src/shell/drawer.ts`
```ts
import {
  createCommandRegistry,
  executeCommand,
  completeShellInput,
  type OutputLine,
  type ShellContext,
} from './commands';

const HISTORY_KEY = 'mohamed_shell_history_v1';

function loadHistory(): string[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string').slice(-50) : [];
  } catch {
    return [];
  }
}

function saveHistory(history: string[]): void {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(-50)));
  } catch {
    // ignore storage failures
  }
}

export interface ShellController {
  open: () => void;
  close: () => void;
  toggle: () => void;
  isOpen: () => boolean;
  runCommand: (cmd: string) => Promise<void>;
}

export function mountShellDrawer(ctx: ShellContext): ShellController {
  ctx.state.history = loadHistory();
  const registry = createCommandRegistry();

  const drawer = document.createElement('section');
  drawer.id = 'cli-drawer';
  drawer.className = 'cli-drawer';
  drawer.setAttribute('aria-label', 'Interactive shell');
  drawer.hidden = true;
  drawer.dataset.open = 'false';

  const logEl = document.createElement('div');
  logEl.className = 'cli-log';
  logEl.setAttribute('role', 'log');
  logEl.setAttribute('aria-live', 'polite');

  const inputRow = document.createElement('div');
  inputRow.className = 'cli-input-row';

  const promptSpan = document.createElement('span');
  promptSpan.className = 'cli-prompt';
  promptSpan.textContent = ctx.ui.shell.prompt;

  const input = document.createElement('input');
  input.id = 'cli-input';
  input.type = 'text';
  input.className = 'cli-input';
  input.setAttribute('aria-label', ctx.ui.shell.inputLabel);
  input.setAttribute('autocapitalize', 'off');
  input.setAttribute('autocorrect', 'off');
  input.setAttribute('spellcheck', 'false');
  input.setAttribute('inputmode', 'text');

  inputRow.append(promptSpan, input);

  const pillsRow = document.createElement('div');
  pillsRow.className = 'cli-pills';
  const pillCommands = ['ls', 'competitions', 'projects', 'cv', 'contact', 'gui'];
  for (const cmd of pillCommands) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cli-pill';
    btn.textContent = `[ ${cmd} ]`;
    btn.addEventListener('click', () => {
      void runCommand(cmd);
      input.focus();
    });
    pillsRow.appendChild(btn);
  }

  drawer.append(logEl, inputRow, pillsRow);
  document.body.appendChild(drawer);

  let openState = false;
  let historyIdx = ctx.state.history.length;
  let skipStream = false;

  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const appendLineEl = (tokens: OutputLine): void => {
    const lineDiv = document.createElement('div');
    lineDiv.className = 'cli-line';
    for (const tok of tokens) {
      if (tok.action?.type === 'run') {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cli-token-btn';
        btn.textContent = tok.text;
        const cmdToRun = tok.action.command;
        btn.addEventListener('click', () => {
          void runCommand(cmdToRun);
        });
        lineDiv.appendChild(btn);
      } else if (tok.action?.type === 'url') {
        const a = document.createElement('a');
        a.className = 'cli-token-link';
        a.href = tok.action.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.textContent = tok.text;
        lineDiv.appendChild(a);
      } else {
        const span = document.createElement('span');
        span.className = `cli-tok-${tok.kind ?? 'normal'}`;
        span.textContent = tok.text;
        lineDiv.appendChild(span);
      }
    }
    logEl.appendChild(lineDiv);
    logEl.scrollTop = logEl.scrollHeight;
  };

  const streamLines = async (lines: OutputLine[]): Promise<void> => {
    if (lines.length === 0) return;
    if (prefersReducedMotion() || lines.length <= 2) {
      for (const l of lines) appendLineEl(l);
      return;
    }
    skipStream = false;
    const onSkip = () => {
      skipStream = true;
    };
    window.addEventListener('keydown', onSkip, { once: true });
    for (const l of lines) {
      appendLineEl(l);
      if (!skipStream) {
        const charCount = l.reduce((acc, t) => acc + t.text.length, 0);
        const delay = Math.min(45, Math.max(8, Math.round((charCount / 400) * 1000)));
        await new Promise((r) => setTimeout(r, delay));
      }
    }
    window.removeEventListener('keydown', onSkip);
  };

  ctx.actions.clearOutput = () => {
    logEl.replaceChildren();
  };

  // Welcome line
  appendLineEl([{ text: ctx.ui.shell.welcome, kind: 'muted' }]);

  const updateStatusMode = (isShell: boolean) => {
    const modeEl = document.getElementById('status-mode');
    if (modeEl) {
      modeEl.textContent = isShell ? (modeEl.dataset.shell ?? '-- SHELL --') : (modeEl.dataset.gui ?? '-- GUI --');
    }
    const toggleBtn = document.getElementById('mode-toggle');
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-pressed', isShell ? 'true' : 'false');
      toggleBtn.textContent = isShell
        ? (toggleBtn.dataset.guiLabel ?? '⊞ GUI')
        : (toggleBtn.dataset.cliLabel ?? '>_ CLI');
    }
  };

  const open = () => {
    if (openState) return;
    openState = true;
    drawer.hidden = false;
    requestAnimationFrame(() => {
      drawer.dataset.open = 'true';
    });
    updateStatusMode(true);
    try {
      sessionStorage.setItem('shellOpen', '1');
    } catch {
      // ignore
    }
    setTimeout(() => input.focus(), 40);
  };

  const close = () => {
    if (!openState) return;
    openState = false;
    drawer.dataset.open = 'false';
    updateStatusMode(false);
    try {
      sessionStorage.setItem('shellOpen', '0');
    } catch {
      // ignore
    }
    const onEnd = () => {
      if (!openState) drawer.hidden = true;
    };
    if (prefersReducedMotion()) {
      drawer.hidden = true;
    } else {
      setTimeout(onEnd, 190);
    }
  };

  ctx.actions.closeShell = close;

  const runCommand = async (raw: string): Promise<void> => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    appendLineEl([
      { text: `${ctx.ui.shell.prompt} `, kind: 'cmd' },
      { text: trimmed, kind: 'normal' },
    ]);
    if (ctx.state.history[ctx.state.history.length - 1] !== trimmed) {
      ctx.state.history.push(trimmed);
      saveHistory(ctx.state.history);
    }
    historyIdx = ctx.state.history.length;

    const result = await executeCommand(trimmed, registry, ctx);
    if (!result.clear) {
      await streamLines(result.lines);
    }
    promptSpan.textContent = ctx.state.cwd === '~'
      ? ctx.ui.shell.prompt
      : `guest@mohamed:${ctx.state.cwd}$`;
  };

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const val = input.value;
      input.value = '';
      void runCommand(val);
      return;
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (historyIdx > 0) {
        historyIdx--;
        input.value = ctx.state.history[historyIdx] ?? '';
      }
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx < ctx.state.history.length - 1) {
        historyIdx++;
        input.value = ctx.state.history[historyIdx] ?? '';
      } else {
        historyIdx = ctx.state.history.length;
        input.value = '';
      }
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      const matches = completeShellInput(input.value, registry, ctx);
      if (matches.length === 1) {
        const parts = input.value.split(/\s+/);
        if (/\s$/.test(input.value)) {
          input.value = `${input.value}${matches[0]}`;
        } else {
          parts[parts.length - 1] = matches[0]!;
          input.value = parts.join(' ');
        }
      } else if (matches.length > 1) {
        appendLineEl([{ text: matches.join('  '), kind: 'muted' }]);
      }
      return;
    }
    if (e.ctrlKey && e.key.toLowerCase() === 'l') {
      e.preventDefault();
      ctx.actions.clearOutput();
      return;
    }
    if (e.ctrlKey && e.key.toLowerCase() === 'c') {
      e.preventDefault();
      appendLineEl([
        { text: `${ctx.ui.shell.prompt} ${input.value}^C`, kind: 'muted' },
      ]);
      input.value = '';
    }
  });

  return {
    open,
    close,
    toggle: () => (openState ? close() : open()),
    isOpen: () => openState,
    runCommand,
  };
}
```

### `src/shell/palette.ts`
```ts
import type { UiStrings } from '../lib/data';
import { SECTIONS } from '../lib/career';

export interface PaletteItem {
  id: string;
  label: string;
  meta: string;
  kind: 'section' | 'command';
  run: () => void;
}

function fuzzyScore(query: string, target: string): number {
  const q = query.toLowerCase();
  const t = target.toLowerCase();
  if (!q) return 1;
  if (t.includes(q)) return 100 - t.indexOf(q);
  let qi = 0;
  let score = 0;
  for (let ti = 0; ti < t.length && qi < q.length; ti++) {
    if (t[ti] === q[qi]) {
      qi++;
      score += 2;
    }
  }
  return qi === q.length ? score : 0;
}

export interface PaletteController {
  open: () => void;
  close: () => void;
  toggle: () => void;
}

export function mountCommandPalette(
  ui: UiStrings,
  onJumpSection: (id: string) => void,
  onRunCommand: (cmd: string) => void
): PaletteController {
  const backdrop = document.createElement('div');
  backdrop.id = 'cmd-palette';
  backdrop.className = 'palette-backdrop';
  backdrop.hidden = true;
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');
  backdrop.setAttribute('aria-label', ui.palette.placeholder);

  const box = document.createElement('div');
  box.className = 'palette-box';

  const input = document.createElement('input');
  input.type = 'text';
  input.className = 'palette-input';
  input.placeholder = ui.palette.placeholder;
  input.setAttribute('aria-label', ui.palette.placeholder);

  const list = document.createElement('ul');
  list.className = 'palette-results';
  list.setAttribute('role', 'listbox');

  box.append(input, list);
  backdrop.appendChild(box);
  document.body.appendChild(backdrop);

  const items: PaletteItem[] = [
    ...SECTIONS.map((s) => ({
      id: `sec-${s.id}`,
      label: ui.sections[s.key],
      meta: ui.palette.sectionsGroup,
      kind: 'section' as const,
      run: () => onJumpSection(s.id),
    })),
    ...Object.entries(ui.shell.helpCommands).map(([cmd, desc]) => ({
      id: `cmd-${cmd}`,
      label: cmd,
      meta: desc,
      kind: 'command' as const,
      run: () => onRunCommand(cmd),
    })),
  ];

  let filtered: PaletteItem[] = items.slice(0, 12);
  let selectedIdx = 0;

  const render = () => {
    list.replaceChildren();
    if (filtered.length === 0) {
      const emptyLi = document.createElement('li');
      emptyLi.className = 'palette-item';
      emptyLi.textContent = ui.palette.empty;
      list.appendChild(emptyLi);
      return;
    }
    filtered.forEach((item, idx) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'palette-item';
      btn.setAttribute('role', 'option');
      btn.setAttribute('aria-selected', idx === selectedIdx ? 'true' : 'false');

      const left = document.createElement('span');
      left.textContent = item.kind === 'command' ? `>_ ${item.label}` : `# ${item.label}`;
      const right = document.createElement('span');
      right.className = 'palette-item-meta';
      right.textContent = item.meta;

      btn.append(left, right);
      btn.addEventListener('click', () => {
        close();
        item.run();
      });
      li.appendChild(btn);
      list.appendChild(li);
    });
  };

  const open = () => {
    backdrop.hidden = false;
    input.value = '';
    filtered = items.slice(0, 12);
    selectedIdx = 0;
    render();
    input.focus();
  };

  const close = () => {
    backdrop.hidden = true;
  };

  input.addEventListener('input', () => {
    const q = input.value.trim();
    if (!q) {
      filtered = items.slice(0, 12);
    } else {
      filtered = items
        .map((it) => ({ it, score: Math.max(fuzzyScore(q, it.label), fuzzyScore(q, it.meta) * 0.5) }))
        .filter((x) => x.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 12)
        .map((x) => x.it);
    }
    selectedIdx = 0;
    render();
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      close();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (filtered.length > 0) {
        selectedIdx = (selectedIdx + 1) % filtered.length;
        render();
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filtered.length > 0) {
        selectedIdx = (selectedIdx - 1 + filtered.length) % filtered.length;
        render();
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const chosen = filtered[selectedIdx];
      if (chosen) {
        close();
        chosen.run();
      }
    }
  });

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) close();
  });

  return {
    open,
    close,
    toggle: () => (backdrop.hidden ? open() : close()),
  };
}
```

### `src/shell/runtime.ts`
```ts
import '../styles/shell.css';
import type { Identity, Puzzle } from '../data/schema';
import type { HeroStats, Locale, ResolvedEntry, UiStrings } from '../lib/data';
import { buildVirtualFs } from './vfs';
import { mountShellDrawer, type ShellController } from './drawer';
import { mountCommandPalette, type PaletteController } from './palette';
import { mountTriangleSvg } from '../geometry/triangle';
import type { ShellContext } from './commands';

export interface ShellBootstrapPayload {
  lang: Locale;
  ui: UiStrings;
  identity: Identity;
  entries: ResolvedEntry[];
  puzzles: Puzzle[];
  stats: HeroStats;
  neofetchArt: string;
}

export interface RuntimeHooks {
  discoveries: Set<string>;
  recordDiscovery: (id: string) => void;
  setTheme: (theme: 'paper' | 'ink') => void;
  getTheme: () => 'paper' | 'ink';
  decodeBase64: (b64: string) => string;
}

export interface RuntimeInstance {
  shell: ShellController;
  palette: PaletteController;
  openGeoModal: () => void;
  closeGeoModal: () => void;
}

export function initShellRuntime(hooks: RuntimeHooks): RuntimeInstance {
  const dataEl = document.getElementById('shell-data');
  if (!dataEl || !dataEl.textContent) {
    throw new Error('Missing #shell-data payload');
  }
  const payload = JSON.parse(dataEl.textContent) as ShellBootstrapPayload;
  const phoneDecoded = hooks.decodeBase64(payload.identity.phoneB64);

  const vfsRoot = buildVirtualFs({
    lang: payload.lang,
    ui: payload.ui,
    identity: payload.identity,
    entries: payload.entries,
    puzzles: payload.puzzles,
    phoneDecoded,
  });

  // Fullscreen geometry modal
  const geoModal = document.createElement('div');
  geoModal.id = 'geo-modal';
  geoModal.className = 'geo-modal';
  geoModal.hidden = true;
  geoModal.setAttribute('role', 'dialog');
  geoModal.setAttribute('aria-modal', 'true');
  geoModal.setAttribute('aria-label', payload.ui.hero.geometry.title);

  const geoBar = document.createElement('div');
  geoBar.className = 'geo-modal-bar';
  const geoTitle = document.createElement('span');
  geoTitle.textContent = payload.ui.hero.geometry.title;
  const geoReadout = document.createElement('span');
  const geoBtns = document.createElement('div');
  geoBtns.style.display = 'flex';
  geoBtns.style.gap = '8px';

  const geoReset = document.createElement('button');
  geoReset.type = 'button';
  geoReset.className = 'chrome-btn';
  geoReset.textContent = payload.ui.hero.geometry.reset;

  const geoClose = document.createElement('button');
  geoClose.type = 'button';
  geoClose.className = 'chrome-btn';
  geoClose.textContent = `[ ${payload.ui.header.guiToggle} ]`;

  geoBtns.append(geoReset, geoClose);
  geoBar.append(geoTitle, geoReadout, geoBtns);

  const geoStage = document.createElement('div');
  geoStage.className = 'geo-modal-stage';
  const geoSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  geoSvg.setAttribute('viewBox', '0 0 360 270');
  geoSvg.setAttribute('role', 'group');
  geoSvg.setAttribute('aria-label', payload.ui.hero.geometry.ariaLabel);
  geoStage.appendChild(geoSvg);

  geoModal.append(geoBar, geoStage);
  document.body.appendChild(geoModal);

  let geoMounted = false;
  const openGeoModal = () => {
    geoModal.hidden = false;
    if (!geoMounted) {
      geoMounted = true;
      mountTriangleSvg({
        svg: geoSvg,
        readoutEl: geoReadout,
        resetBtn: geoReset,
        prefixR: payload.ui.hero.geometry.readoutPrefix,
        midLabel: payload.ui.hero.geometry.readoutMid,
        animate: false,
        onInteract: () => hooks.recordDiscovery('geo'),
      });
    }
    geoClose.focus();
  };

  const closeGeoModal = () => {
    geoModal.hidden = true;
  };

  geoClose.addEventListener('click', closeGeoModal);

  const ctx: ShellContext = {
    lang: payload.lang,
    ui: payload.ui,
    identity: payload.identity,
    entries: payload.entries,
    puzzles: payload.puzzles,
    stats: payload.stats,
    neofetchArt: payload.neofetchArt,
    phoneDecoded,
    vfsRoot,
    state: {
      cwd: '~',
      history: [],
      activePuzzleId: null,
      hintIndex: 0,
      discoveries: hooks.discoveries,
    },
    actions: {
      closeShell: () => {},
      clearOutput: () => {},
      setTheme: hooks.setTheme,
      getTheme: hooks.getTheme,
      switchLang: (targetLang) => {
        try {
          localStorage.setItem('lang', targetLang);
        } catch {
          // ignore
        }
        const hash = window.location.hash || '';
        window.location.href = `/${targetLang}/${hash}`;
      },
      jumpToSection: (id) => {
        window.location.hash = `#/${id}`;
        const el = document.getElementById(id);
        el?.scrollIntoView({ block: 'start' });
      },
      openUrl: (url) => {
        window.open(url, '_blank', 'noopener,noreferrer');
      },
      copyText: async (text) => {
        try {
          await navigator.clipboard.writeText(text);
          return true;
        } catch {
          return false;
        }
      },
      openGeo: openGeoModal,
      recordDiscovery: hooks.recordDiscovery,
    },
  };

  const shell = mountShellDrawer(ctx);
  const palette = mountCommandPalette(
    payload.ui,
    (secId) => {
      ctx.actions.jumpToSection(secId);
    },
    (cmd) => {
      shell.open();
      void shell.runCommand(cmd);
    }
  );

  return {
    shell,
    palette,
    openGeoModal,
    closeGeoModal,
  };
}
```

### `src/shell/__tests__/shell.test.ts`
```ts
import { describe, it, expect, vi } from 'vitest';
import { parseCommand, findNearestCommand } from '../parser';
import { buildVirtualFs, resolveVfsPath, listDir } from '../vfs';
import {
  createCommandRegistry,
  executeCommand,
  completeShellInput,
  type ShellContext,
} from '../commands';
import {
  getIdentity,
  getResolvedEntries,
  getUi,
  getPuzzles,
  computeHeroStats,
} from '../../lib/data';

function makeTestContext(lang: 'en' | 'fr' = 'en'): ShellContext {
  const ui = getUi(lang);
  const identity = getIdentity();
  const entries = getResolvedEntries(lang);
  const puzzles = getPuzzles();
  const stats = computeHeroStats();
  const phoneDecoded = '[phone removed]';
  const vfsRoot = buildVirtualFs({ lang, ui, identity, entries, puzzles, phoneDecoded });

  const discoveries = new Set<string>();

  return {
    lang,
    ui,
    identity,
    entries,
    puzzles,
    stats,
    neofetchArt: 'ART',
    phoneDecoded,
    vfsRoot,
    state: {
      cwd: '~',
      history: [],
      activePuzzleId: null,
      hintIndex: 0,
      discoveries,
    },
    actions: {
      closeShell: vi.fn(),
      clearOutput: vi.fn(),
      setTheme: vi.fn(),
      getTheme: () => 'paper',
      switchLang: vi.fn(),
      jumpToSection: vi.fn(),
      openUrl: vi.fn(),
      copyText: vi.fn(async () => true),
      openGeo: vi.fn(),
      recordDiscovery: (id) => discoveries.add(id),
    },
  };
}

describe('Shell parser, VFS, and commands', () => {
  it('parses quoted arguments and flags', () => {
    const p = parseCommand('competitions --role coach --year 2025');
    expect(p.cmd).toBe('competitions');
    expect(p.flags['role']).toBe('coach');
    expect(p.flags['year']).toBe('2025');
  });

  it('suggests nearest command on typo', () => {
    expect(findNearestCommand('proejcts', ['projects', 'competitions', 'skills'])).toBe('projects');
  });

  it('hides .secrets unless ls -a is used', async () => {
    const ctx = makeTestContext('en');
    const reg = createCommandRegistry();
    const { node } = resolveVfsPath(ctx.vfsRoot, '~', '.');
    expect(listDir(node!, false).some((n) => n.name === '.secrets')).toBe(false);
    expect(listDir(node!, true).some((n) => n.name === '.secrets')).toBe(true);

    await executeCommand('ls -a', reg, ctx);
    expect(ctx.state.discoveries.has('secrets')).toBe(true);
  });

  it('autocompletes commands and paths', () => {
    const ctx = makeTestContext('en');
    const reg = createCommandRegistry();
    expect(completeShellInput('comp', reg, ctx)).toContain('competitions');
    expect(completeShellInput('cat educ', reg, ctx)).toEqual(['education/']);
  });

  it('runs solve 1 -> hint -> answer 45 flow', async () => {
    const ctx = makeTestContext('en');
    const reg = createCommandRegistry();

    const s = await executeCommand('solve 1', reg, ctx);
    expect(s.lines[0]?.[0]?.text).toContain('Puzzle #1');

    const h1 = await executeCommand('hint', reg, ctx);
    expect(h1.lines[0]?.[0]?.text).toContain('Hint 1/3');

    const ans = await executeCommand('answer 45', reg, ctx);
    expect(ans.lines[0]?.[0]?.text).toContain('Correct');
    expect(ctx.state.discoveries.has('puzzle')).toBe(true);
  });

  it('triggers sudo and man man easter eggs', async () => {
    const ctx = makeTestContext('en');
    const reg = createCommandRegistry();

    const sudoRes = await executeCommand('sudo rm -rf /', reg, ctx);
    expect(sudoRes.lines[0]?.[0]?.text).toContain('Problem Selection Committee');
    expect(ctx.state.discoveries.has('sudo')).toBe(true);

    const manRes = await executeCommand('man man', reg, ctx);
    expect(manRes.lines[0]?.[0]?.text).toContain('MAN(1)');
    expect(ctx.state.discoveries.has('man-man')).toBe(true);
  });
});
```

### `src/geometry/triangle.ts`
```ts
export interface Point {
  x: number;
  y: number;
}

export interface TriangleGeometry {
  A: Point;
  B: Point;
  C: Point;
  O: Point; // Circumcenter
  R: number; // Circumradius
  G: Point; // Centroid
  H: Point; // Orthocenter
  N: Point; // Nine-point center
  r9: number; // Nine-point radius (R / 2)
  Ma: Point;
  Mb: Point;
  Mc: Point;
}

export function dist(p: Point, q: Point): number {
  return Math.hypot(p.x - q.x, p.y - q.y);
}

export function midpoint(p: Point, q: Point): Point {
  return { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 };
}

export function computeTriangleGeometry(A: Point, B: Point, C: Point): TriangleGeometry | null {
  const d = 2 * (A.x * (B.y - C.y) + B.x * (C.y - A.y) + C.x * (A.y - B.y));
  if (Math.abs(d) < 1e-4) {
    return null;
  }

  const a2 = A.x * A.x + A.y * A.y;
  const b2 = B.x * B.x + B.y * B.y;
  const c2 = C.x * C.x + C.y * C.y;

  const ox = (a2 * (B.y - C.y) + b2 * (C.y - A.y) + c2 * (A.y - B.y)) / d;
  const oy = (a2 * (C.x - B.x) + b2 * (A.x - C.x) + c2 * (B.x - A.x)) / d;

  const O: Point = { x: ox, y: oy };
  const R = dist(O, A);
  const G: Point = { x: (A.x + B.x + C.x) / 3, y: (A.y + B.y + C.y) / 3 };
  const H: Point = { x: A.x + B.x + C.x - 2 * O.x, y: A.y + B.y + C.y - 2 * O.y };
  const N: Point = midpoint(O, H);
  const r9 = R / 2;

  return {
    A,
    B,
    C,
    O,
    R,
    G,
    H,
    N,
    r9,
    Ma: midpoint(B, C),
    Mb: midpoint(C, A),
    Mc: midpoint(A, B),
  };
}

const SVG_NS = 'http://www.w3.org/2000/svg';

function svgEl<K extends keyof SVGElementTagNameMap>(
  tag: K,
  attrs: Record<string, string | number> = {}
): SVGElementTagNameMap[K] {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, String(v));
  }
  return el;
}

export interface GeoOptions {
  svg: SVGSVGElement;
  readoutEl?: HTMLElement | null;
  resetBtn?: HTMLButtonElement | null;
  prefixR?: string;
  midLabel?: string;
  animate?: boolean;
  onInteract?: () => void;
}

const DEFAULT_VERTICES: [Point, Point, Point] = [
  { x: 155, y: 52 },
  { x: 86, y: 205 },
  { x: 274, y: 198 },
];

export function mountTriangleSvg(opts: GeoOptions): { reset: () => void } {
  const { svg, readoutEl, resetBtn, onInteract } = opts;
  const prefixR = opts.prefixR ?? 'R =';
  const midLabel = opts.midLabel ?? 'nine-point radius = R/2 =';
  const vertices: [Point, Point, Point] = [
    { ...DEFAULT_VERTICES[0] },
    { ...DEFAULT_VERTICES[1] },
    { ...DEFAULT_VERTICES[2] },
  ];

  // Clear existing SVG children except <title> and <desc>
  Array.from(svg.children).forEach((ch) => {
    if (ch.tagName !== 'title' && ch.tagName !== 'desc') {
      ch.remove();
    }
  });

  const circumcircle = svgEl('circle', {
    fill: 'none',
    stroke: 'var(--muted)',
    'stroke-width': 1,
    'stroke-dasharray': '4 3',
    opacity: 0.75,
  });

  const ninePointCircle = svgEl('circle', {
    fill: 'none',
    stroke: 'var(--accent)',
    'stroke-width': 1.5,
  });

  const eulerLine = svgEl('line', {
    stroke: 'var(--muted)',
    'stroke-width': 1,
    'stroke-dasharray': '2 3',
  });

  const trianglePoly = svgEl('polygon', {
    fill: 'none',
    stroke: 'var(--ink)',
    'stroke-width': 1.75,
    'stroke-linejoin': 'round',
  });

  const centerO = svgEl('circle', { r: 2.5, fill: 'var(--muted)' });
  const centerG = svgEl('circle', { r: 2.5, fill: 'var(--ink)' });
  const centerH = svgEl('circle', { r: 2.5, fill: 'var(--muted)' });
  const centerN = svgEl('circle', { r: 3, fill: 'var(--accent)' });

  const midDots = [0, 1, 2].map(() =>
    svgEl('circle', { r: 2.2, fill: 'var(--accent)', opacity: 0.85 })
  );

  const labelO = svgEl('text', { fill: 'var(--muted)', 'font-size': 9, 'font-family': 'var(--font-mono)' });
  labelO.textContent = 'O';
  const labelG = svgEl('text', { fill: 'var(--ink)', 'font-size': 9, 'font-family': 'var(--font-mono)' });
  labelG.textContent = 'G';
  const labelH = svgEl('text', { fill: 'var(--muted)', 'font-size': 9, 'font-family': 'var(--font-mono)' });
  labelH.textContent = 'H';

  const vertexNames = ['A', 'B', 'C'] as const;
  const vertexHandles = vertexNames.map((name, idx) => {
    const g = svgEl('g', {
      tabindex: 0,
      role: 'slider',
      'aria-label': `Vertex ${name}`,
      'aria-valuemin': 16,
      'aria-valuemax': 344,
      'aria-valuenow': Math.round(vertices[idx]!.x),
      style: 'cursor: grab;',
    });
    const hit = svgEl('circle', { r: 16, fill: 'transparent' });
    const dot = svgEl('circle', {
      r: 4.5,
      fill: 'var(--bg)',
      stroke: 'var(--accent)',
      'stroke-width': 2,
    });
    const label = svgEl('text', {
      fill: 'var(--ink)',
      'font-size': 11,
      'font-weight': 700,
      'font-family': 'var(--font-mono)',
    });
    label.textContent = name;
    g.append(hit, dot, label);

    g.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      g.setPointerCapture(e.pointerId);
      g.style.cursor = 'grabbing';

      const onMove = (ev: PointerEvent) => {
        const rect = svg.getBoundingClientRect();
        const vb = svg.viewBox.baseVal;
        const vbW = vb && vb.width ? vb.width : 360;
        const vbH = vb && vb.height ? vb.height : 270;
        const x = Math.max(16, Math.min(vbW - 16, ((ev.clientX - rect.left) / rect.width) * vbW));
        const y = Math.max(16, Math.min(vbH - 16, ((ev.clientY - rect.top) / rect.height) * vbH));
        vertices[idx] = { x, y };
        render();
        onInteract?.();
      };

      const onUp = () => {
        g.style.cursor = 'grab';
        g.removeEventListener('pointermove', onMove);
        g.removeEventListener('pointerup', onUp);
        g.removeEventListener('pointercancel', onUp);
      };

      g.addEventListener('pointermove', onMove);
      g.addEventListener('pointerup', onUp);
      g.addEventListener('pointercancel', onUp);
    });

    g.addEventListener('keydown', (e) => {
      const step = e.shiftKey ? 12 : 4;
      let moved = true;
      const v = vertices[idx]!;
      if (e.key === 'ArrowLeft') v.x = Math.max(16, v.x - step);
      else if (e.key === 'ArrowRight') v.x = Math.min(344, v.x + step);
      else if (e.key === 'ArrowUp') v.y = Math.max(16, v.y - step);
      else if (e.key === 'ArrowDown') v.y = Math.min(254, v.y + step);
      else moved = false;

      if (moved) {
        e.preventDefault();
        render();
        onInteract?.();
      }
    });

    return { g, dot, label, hit };
  });

  svg.append(
    circumcircle,
    ninePointCircle,
    eulerLine,
    trianglePoly,
    centerO,
    centerG,
    centerH,
    centerN,
    ...midDots,
    labelO,
    labelG,
    labelH,
    ...vertexHandles.map((vh) => vh.g)
  );

  function render(): void {
    const [A, B, C] = vertices;
    trianglePoly.setAttribute('points', `${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`);

    vertices.forEach((p, idx) => {
      const vh = vertexHandles[idx]!;
      vh.g.setAttribute('aria-valuenow', String(Math.round(p.x)));
      vh.hit.setAttribute('cx', String(p.x));
      vh.hit.setAttribute('cy', String(p.y));
      vh.dot.setAttribute('cx', String(p.x));
      vh.dot.setAttribute('cy', String(p.y));
      const offsetY = idx === 0 ? -10 : 16;
      const offsetX = idx === 1 ? -14 : idx === 2 ? 8 : -4;
      vh.label.setAttribute('x', String(p.x + offsetX));
      vh.label.setAttribute('y', String(p.y + offsetY));
    });

    const geo = computeTriangleGeometry(A, B, C);
    if (!geo) return;

    circumcircle.setAttribute('cx', String(geo.O.x));
    circumcircle.setAttribute('cy', String(geo.O.y));
    circumcircle.setAttribute('r', String(geo.R));

    ninePointCircle.setAttribute('cx', String(geo.N.x));
    ninePointCircle.setAttribute('cy', String(geo.N.y));
    ninePointCircle.setAttribute('r', String(geo.r9));

    // Extend Euler line slightly past O and H
    const dx = geo.H.x - geo.O.x;
    const dy = geo.H.y - geo.O.y;
    eulerLine.setAttribute('x1', String(geo.O.x - dx * 0.25));
    eulerLine.setAttribute('y1', String(geo.O.y - dy * 0.25));
    eulerLine.setAttribute('x2', String(geo.H.x + dx * 0.25));
    eulerLine.setAttribute('y2', String(geo.H.y + dy * 0.25));

    centerO.setAttribute('cx', String(geo.O.x));
    centerO.setAttribute('cy', String(geo.O.y));
    centerG.setAttribute('cx', String(geo.G.x));
    centerG.setAttribute('cy', String(geo.G.y));
    centerH.setAttribute('cx', String(geo.H.x));
    centerH.setAttribute('cy', String(geo.H.y));
    centerN.setAttribute('cx', String(geo.N.x));
    centerN.setAttribute('cy', String(geo.N.y));

    labelO.setAttribute('x', String(geo.O.x + 5));
    labelO.setAttribute('y', String(geo.O.y - 4));
    labelG.setAttribute('x', String(geo.G.x + 5));
    labelG.setAttribute('y', String(geo.G.y - 4));
    labelH.setAttribute('x', String(geo.H.x + 5));
    labelH.setAttribute('y', String(geo.H.y - 4));

    const mids = [geo.Ma, geo.Mb, geo.Mc];
    mids.forEach((m, i) => {
      midDots[i]!.setAttribute('cx', String(m.x));
      midDots[i]!.setAttribute('cy', String(m.y));
    });

    if (readoutEl) {
      const rUnits = (geo.R / 25).toFixed(2);
      const r9Units = (geo.r9 / 25).toFixed(2);
      readoutEl.textContent = `${prefixR} ${rUnits} · ${midLabel} ${r9Units}`;
    }
  }

  render();

  // Compass-and-straightedge stepped reveal (~2.5s) unless reduced motion
  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (opts.animate && !reduced) {
    const stages = [
      [trianglePoly],
      [circumcircle, centerO, labelO],
      [...midDots, ninePointCircle, centerN],
      [eulerLine, centerG, labelG, centerH, labelH],
    ];
    stages.forEach((els) => els.forEach((el) => el.setAttribute('opacity', '0')));
    stages.forEach((els, idx) => {
      setTimeout(() => {
        els.forEach((el) => {
          el.style.transition = 'opacity 420ms ease';
          el.setAttribute('opacity', el === circumcircle ? '0.75' : '1');
        });
      }, idx * 600);
    });
  }

  const reset = () => {
    vertices[0] = { ...DEFAULT_VERTICES[0] };
    vertices[1] = { ...DEFAULT_VERTICES[1] };
    vertices[2] = { ...DEFAULT_VERTICES[2] };
    render();
  };

  resetBtn?.addEventListener('click', () => {
    reset();
    onInteract?.();
  });

  return { reset };
}
```

### `src/geometry/__tests__/triangle.test.ts`
```ts
import { describe, it, expect } from 'vitest';
import { computeTriangleGeometry, dist } from '../triangle';

describe('Euclidean triangle geometry', () => {
  it('computes nine-point radius equal to R / 2 for random non-degenerate triangles', () => {
    // Deterministic pseudo-random generator
    let seed = 42;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return (seed / 4294967296) * 300;
    };

    for (let i = 0; i < 50; i++) {
      const A = { x: rand(), y: rand() };
      const B = { x: rand(), y: rand() };
      const C = { x: rand(), y: rand() };
      const geo = computeTriangleGeometry(A, B, C);
      if (!geo) continue;

      expect(Math.abs(geo.r9 - geo.R / 2)).toBeLessThan(1e-9);
      // Nine-point circle passes through all three side midpoints
      expect(Math.abs(dist(geo.N, geo.Ma) - geo.r9)).toBeLessThan(1e-7);
      expect(Math.abs(dist(geo.N, geo.Mb) - geo.r9)).toBeLessThan(1e-7);
      expect(Math.abs(dist(geo.N, geo.Mc) - geo.r9)).toBeLessThan(1e-7);
    }
  });

  it('returns null for collinear points', () => {
    const geo = computeTriangleGeometry({ x: 0, y: 0 }, { x: 10, y: 10 }, { x: 20, y: 20 });
    expect(geo).toBeNull();
  });
});
```

### `src/styles/tokens.css`
```css
:root,
[data-theme='paper'] {
  --bg: #F4F2EC;
  --surface: #ECE9E1;
  --ink: #16181C;
  --muted: #5B606A;
  --line: #CFCABD;
  --accent: #0B6E55;
  --accent-ink: #F4F2EC;
  --grid: rgba(22, 24, 28, 0.06);

  /* Terminal & status tokens (WCAG AA on paper) */
  --term-cmd: #0B6E55;
  --term-path: #16181C;
  --term-ok: #0E6B47;
  --term-warn: #8A5300;
  --term-err: #A12622;
}

[data-theme='ink'] {
  --bg: #0B1018;
  --surface: #121925;
  --ink: #E7EAF0;
  --muted: #8B93A3;
  --line: #243044;
  --accent: #F2B33D;
  --accent-ink: #0B1018;
  --grid: rgba(231, 234, 240, 0.07);

  /* Terminal & status tokens (WCAG AA on blueprint ink) */
  --term-cmd: #F2B33D;
  --term-path: #E7EAF0;
  --term-ok: #4ADE80;
  --term-warn: #F2B33D;
  --term-err: #F87171;
}

:root {
  --font-mono: 'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  --font-serif: 'Newsreader Variable', 'Newsreader', Georgia, 'Times New Roman', serif;
  --radius: 2px;
  --ease: cubic-bezier(0.2, 0.8, 0.2, 1);
  --dur-fast: 140ms;
  --dur-shell: 180ms;
  --header-h: 52px;
  --statusbar-h: 34px;
}
```

### `src/styles/shell.css`
```css
.cli-drawer {
  position: fixed;
  inset-inline: 0;
  inset-block-end: var(--statusbar-h);
  height: 68dvh;
  z-index: 80;
  background: var(--bg);
  border-block-start: 1px solid var(--line);
  display: flex;
  flex-direction: column;
  font-family: var(--font-mono);
  font-size: 0.875rem;
  line-height: 1.5;
  transform: translateY(100%);
  transition: transform var(--dur-shell) var(--ease);
}

.cli-drawer[data-open='true'] {
  transform: translateY(0);
}

.cli-drawer[hidden] {
  display: none;
}

@media (min-width: 760px) {
  .cli-drawer {
    inset-block-start: var(--header-h);
    inset-block-end: auto;
    height: 60vh;
    border-block-start: 0;
    border-block-end: 1px solid var(--line);
    transform: translateY(-100%);
  }

  .cli-drawer[data-open='true'] {
    transform: translateY(0);
  }
}

.cli-log {
  flex: 1;
  overflow-y: auto;
  padding: 14px clamp(12px, 3vw, 24px);
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.cli-line {
  white-space: pre-wrap;
  word-break: break-word;
}

.cli-tok-normal { color: var(--ink); }
.cli-tok-cmd { color: var(--term-cmd); }
.cli-tok-ok { color: var(--term-ok); }
.cli-tok-warn { color: var(--term-warn); }
.cli-tok-err { color: var(--term-err); }
.cli-tok-muted { color: var(--muted); }

.cli-token-btn {
  background: transparent;
  border: 0;
  padding: 0;
  font: inherit;
  color: var(--term-cmd);
  text-decoration: underline;
  text-underline-offset: 2px;
  cursor: pointer;
}

.cli-token-link {
  color: var(--term-cmd);
  text-decoration: underline;
  text-underline-offset: 2px;
}

.cli-input-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px clamp(12px, 3vw, 24px);
  border-block-start: 1px solid var(--line);
  background: var(--surface);
}

.cli-prompt {
  color: var(--accent);
  font-weight: 600;
  white-space: nowrap;
}

.cli-input {
  flex: 1;
  min-width: 0;
  min-height: 44px;
  background: transparent;
  border: 0;
  color: var(--ink);
  font-family: var(--font-mono);
  font-size: 0.9375rem;
  outline: none;
}

.cli-pills {
  display: flex;
  align-items: center;
  gap: 6px;
  overflow-x: auto;
  padding: 6px clamp(12px, 3vw, 24px);
  border-block-start: 1px solid var(--line);
  background: var(--bg);
  scrollbar-width: none;
}

.cli-pills::-webkit-scrollbar {
  display: none;
}

.cli-pill {
  min-height: 44px;
  padding-inline: 10px;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  color: var(--ink);
  font-family: var(--font-mono);
  font-size: 0.78rem;
  white-space: nowrap;
  cursor: pointer;
}

.cli-pill:hover {
  border-color: var(--accent);
  color: var(--accent);
}

/* Command Palette */
.palette-backdrop {
  position: fixed;
  inset: 0;
  z-index: 120;
  background: rgba(11, 16, 24, 0.45);
  display: grid;
  place-items: start center;
  padding-block-start: 14vh;
  padding-inline: 16px;
}

.palette-backdrop[hidden] {
  display: none;
}

.palette-box {
  width: min(560px, 100%);
  background: var(--bg);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  font-family: var(--font-mono);
  overflow: hidden;
}

.palette-input {
  width: 100%;
  min-height: 48px;
  padding-inline: 14px;
  border: 0;
  border-block-end: 1px solid var(--line);
  background: var(--surface);
  color: var(--ink);
  font-family: var(--font-mono);
  font-size: 0.9375rem;
  outline: none;
}

.palette-results {
  max-height: 320px;
  overflow-y: auto;
  list-style: none;
  margin: 0;
  padding: 6px;
}

.palette-item {
  width: 100%;
  min-height: 44px;
  padding: 8px 10px;
  background: transparent;
  border: 0;
  border-radius: var(--radius);
  color: var(--ink);
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  text-align: start;
  cursor: pointer;
}

.palette-item:hover,
.palette-item[aria-selected='true'] {
  background: var(--surface);
  color: var(--accent);
}

.palette-item-meta {
  color: var(--muted);
  font-size: 0.72rem;
}

/* Fullscreen Geometry Modal */
.geo-modal {
  position: fixed;
  inset: 0;
  z-index: 110;
  background: var(--bg);
  display: flex;
  flex-direction: column;
  padding: 16px clamp(12px, 3vw, 24px);
  font-family: var(--font-mono);
}

.geo-modal[hidden] {
  display: none;
}

.geo-modal-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-block-end: 12px;
}

.geo-modal-stage {
  flex: 1;
  min-height: 0;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
  display: grid;
  place-items: center;
  padding: 12px;
}

.geo-modal-stage svg {
  width: 100%;
  height: 100%;
  max-height: 76vh;
}
```

### `src/styles/print.css`
```css
@media print {
  .top-bar,
  .toc-rail,
  .status-bar,
  .filter-bar,
  .inline-action-btn,
  .geo-reset-btn,
  #cli-drawer,
  #cmd-palette,
  #geo-modal {
    display: none !important;
  }

  body {
    background: #ffffff !important;
    background-image: none !important;
    color: #000000 !important;
    padding: 0 !important;
    font-size: 10.5pt;
    line-height: 1.45;
  }

  .man-shell-layout {
    display: block !important;
    max-width: 100% !important;
    padding: 0 !important;
  }

  .man-section {
    grid-template-columns: 1fr !important;
    border-block-end: 1px solid #cccccc !important;
    page-break-inside: avoid;
    padding-block: 10px !important;
  }

  .gutter-col {
    display: none !important;
  }

  a {
    color: #000000 !important;
    text-decoration: none !important;
  }
}
```

### `src/layouts/BaseLayout.astro`
```astro
---
import '@fontsource-variable/jetbrains-mono';
import '@fontsource-variable/newsreader';
import '../styles/tokens.css';
import '../styles/manpage.css';
import '../styles/print.css';
import type { Locale } from '../lib/data';

interface Props {
  lang: Locale;
  title: string;
  description: string;
  canonicalPath: string;
  jsonLd?: string;
}

const { lang, title, description, canonicalPath, jsonLd } = Astro.props;
const site = Astro.site?.toString().replace(/\/$/, '') ?? 'https://mohamedboukra.cv';
const canonicalUrl = `${site}${canonicalPath}`;
const enUrl = `${site}/en/`;
const frUrl = `${site}/fr/`;
const ogImageUrl = `${site}/og-${lang}.png`;
---

<!doctype html>
<html lang={lang} data-theme="paper">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>{title}</title>
    <meta name="description" content={description} />
    <link rel="canonical" href={canonicalUrl} />
    <link rel="alternate" hreflang="en" href={enUrl} />
    <link rel="alternate" hreflang="fr" href={frUrl} />
    <link rel="alternate" hreflang="x-default" href={enUrl} />

    <meta property="og:type" content="profile" />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:url" content={canonicalUrl} />
    <meta property="og:locale" content={lang === 'fr' ? 'fr_FR' : 'en_US'} />
    <meta property="og:image" content={ogImageUrl} />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
    <meta name="twitter:image" content={ogImageUrl} />

    <meta name="theme-color" content="#F4F2EC" />

    <script is:inline>
      (function () {
        try {
          var saved = localStorage.getItem('theme');
          var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
          var theme = saved === 'ink' || saved === 'paper' ? saved : (prefersDark ? 'ink' : 'paper');
          document.documentElement.setAttribute('data-theme', theme);
          var meta = document.querySelector('meta[name="theme-color"]');
          if (meta) meta.setAttribute('content', theme === 'ink' ? '#0B1018' : '#F4F2EC');
        } catch (e) {}
      })();
    </script>

    {jsonLd && <script type="application/ld+json" set:html={jsonLd} />}
  </head>
  <body data-lang={lang}>
    <slot />
  </body>
</html>
```

### `src/pages/index.astro`
```astro
---
import { getUi } from '../lib/data';
const ui = getUi('en');
---

<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>{ui.rootRedirect.title}</title>
    <link rel="canonical" href="https://mohamedboukra.cv/en/" />
    <link rel="alternate" hreflang="en" href="https://mohamedboukra.cv/en/" />
    <link rel="alternate" hreflang="fr" href="https://mohamedboukra.cv/fr/" />
    <link rel="alternate" hreflang="x-default" href="https://mohamedboukra.cv/en/" />
    <meta http-equiv="refresh" content="0;url=/en/" />
    <style>
      body {
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
        background: #F4F2EC;
        color: #16181C;
        display: grid;
        place-items: center;
        min-height: 100dvh;
        margin: 0;
        padding: 24px;
      }
      @media (prefers-color-scheme: dark) {
        body { background: #0B1018; color: #E7EAF0; }
        a { color: #F2B33D; }
      }
      main { text-align: center; }
      nav { display: flex; gap: 16px; justify-content: center; margin-top: 12px; }
      a { color: #0B6E55; font-weight: 600; }
    </style>
    <script is:inline>
      (function () {
        try {
          var saved = localStorage.getItem('lang');
          var nav = (navigator.language || '').toLowerCase();
          var target = saved === 'fr' || saved === 'en' ? saved : (nav.startsWith('fr') ? 'fr' : 'en');
          var hash = window.location.hash || '';
          window.location.replace('/' + target + '/' + hash);
        } catch (e) {
          window.location.replace('/en/');
        }
      })();
    </script>
  </head>
  <body>
    <main>
      <h1>mohamed(1) — Mohamed Boukra</h1>
      <p>{ui.rootRedirect.choosing}</p>
      <nav aria-label="Language selection">
        <a href="/en/">{ui.rootRedirect.enLink}</a>
        <a href="/fr/">{ui.rootRedirect.frLink}</a>
      </nav>
    </main>
  </body>
</html>
```

### `src/pages/sitemap.xml.ts`
```ts
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const base = (site?.toString() ?? 'https://mohamedboukra.cv').replace(/\/$/, '');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>${base}/en/</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${base}/en/" />
    <xhtml:link rel="alternate" hreflang="fr" href="${base}/fr/" />
  </url>
  <url>
    <loc>${base}/fr/</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${base}/en/" />
    <xhtml:link rel="alternate" hreflang="fr" href="${base}/fr/" />
  </url>
</urlset>
`;
  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
```

### `src/pages/en/index.astro`
```astro
---
import BaseLayout from '../../layouts/BaseLayout.astro';
import ManPage from '../../components/ManPage.astro';
import { getUi } from '../../lib/data';
import { buildPersonJsonLd } from '../../lib/seo';

const lang = 'en' as const;
const ui = getUi(lang);
const site = Astro.site?.toString() ?? 'https://mohamedboukra.cv';
const jsonLd = buildPersonJsonLd(lang, site);
---

<BaseLayout
  lang={lang}
  title={ui.meta.title}
  description={ui.meta.description}
  canonicalPath="/en/"
  jsonLd={jsonLd}
>
  <ManPage lang={lang} />
  <script>
    import { initApp } from '../../scripts/app';
    initApp('en');
  </script>
</BaseLayout>
```

### `src/pages/fr/index.astro`
```astro
---
import BaseLayout from '../../layouts/BaseLayout.astro';
import ManPage from '../../components/ManPage.astro';
import { getUi } from '../../lib/data';
import { buildPersonJsonLd } from '../../lib/seo';

const lang = 'fr' as const;
const ui = getUi(lang);
const site = Astro.site?.toString() ?? 'https://mohamedboukra.cv';
const jsonLd = buildPersonJsonLd(lang, site);
---

<BaseLayout
  lang={lang}
  title={ui.meta.title}
  description={ui.meta.description}
  canonicalPath="/fr/"
  jsonLd={jsonLd}
>
  <ManPage lang={lang} />
  <script>
    import { initApp } from '../../scripts/app';
    initApp('fr');
  </script>
</BaseLayout>
```

### `src/pages/en/cv.astro`
```astro
---
import CvPrintPage from '../../components/CvPrintPage.astro';
---
<CvPrintPage lang="en" />
```

### `src/pages/fr/cv.astro`
```astro
---
import CvPrintPage from '../../components/CvPrintPage.astro';
---
<CvPrintPage lang="fr" />
```

### `src/scripts/app.ts`
```ts
import type { Locale } from '../lib/format';
import {
  decodeBase64Utf8,
  initThemeToggle,
  initCompetitionFilter,
  initAuthorActions,
  initScrollSpyAndHash,
  initLangToggleSync,
} from './gui';
import { mountTriangleSvg } from '../geometry/triangle';
import type { RuntimeInstance } from '../shell/runtime';

const DISCOVERIES_KEY = 'mohamed_discoveries_v1';
const TOTAL_DISCOVERIES = 8;

function loadDiscoveries(): Set<string> {
  try {
    const raw = localStorage.getItem(DISCOVERIES_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed.filter((x) => typeof x === 'string')) : new Set();
  } catch {
    return new Set();
  }
}

function saveDiscoveries(set: Set<string>): void {
  try {
    localStorage.setItem(DISCOVERIES_KEY, JSON.stringify(Array.from(set)));
  } catch {
    // ignore
  }
}

export function initApp(_lang: Locale): void {
  const discoveries = loadDiscoveries();
  const foundEl = document.getElementById('status-found');

  const updateFoundUi = () => {
    if (!foundEl) return;
    const tpl = foundEl.dataset.template ?? '{count}/{total} found';
    foundEl.textContent = tpl
      .replace('{count}', String(discoveries.size))
      .replace('{total}', String(TOTAL_DISCOVERIES));
  };

  const recordDiscovery = (id: string) => {
    if (!discoveries.has(id)) {
      discoveries.add(id);
      saveDiscoveries(discoveries);
      updateFoundUi();
    }
  };

  updateFoundUi();

  initThemeToggle(recordDiscovery);
  initCompetitionFilter();
  initAuthorActions();
  initScrollSpyAndHash();
  initLangToggleSync();

  // Mount hero geometry
  const heroSvg = document.getElementById('hero-geo-svg') as SVGSVGElement | null;
  if (heroSvg) {
    const readout = document.getElementById('hero-geo-readout');
    const resetBtn = document.getElementById('hero-geo-reset') as HTMLButtonElement | null;
    const text = readout?.textContent ?? '';
    const [prefixPart, midPart] = text.split('·');
    mountTriangleSvg({
      svg: heroSvg,
      readoutEl: readout,
      resetBtn,
      prefixR: prefixPart ? prefixPart.replace('—', '').trim() : 'R =',
      midLabel: midPart ? midPart.replace('—', '').trim() : 'nine-point radius = R/2 =',
      animate: true,
      onInteract: () => recordDiscovery('geo'),
    });
  }

  // Lazy-loaded shell & palette runtime
  let runtimePromise: Promise<RuntimeInstance> | null = null;
  const getRuntime = (): Promise<RuntimeInstance> => {
    if (!runtimePromise) {
      runtimePromise = import('../shell/runtime').then((m) =>
        m.initShellRuntime({
          discoveries,
          recordDiscovery,
          setTheme: (theme) => {
            document.documentElement.setAttribute('data-theme', theme);
            try {
              localStorage.setItem('theme', theme);
            } catch {
              // ignore
            }
            const btn = document.getElementById('theme-toggle') as HTMLButtonElement | null;
            if (btn) {
              btn.textContent = theme === 'ink' ? (btn.dataset.lightIcon ?? '☀') : (btn.dataset.darkIcon ?? '☾');
              btn.setAttribute('aria-pressed', theme === 'ink' ? 'true' : 'false');
            }
          },
          getTheme: () => (document.documentElement.getAttribute('data-theme') === 'ink' ? 'ink' : 'paper'),
          decodeBase64: decodeBase64Utf8,
        })
      );
    }
    return runtimePromise;
  };

  const withViewTransition = (fn: () => void) => {
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const doc = document as Document & { startViewTransition?: (cb: () => void) => void };
    if (!reduced && typeof doc.startViewTransition === 'function') {
      doc.startViewTransition(fn);
    } else {
      fn();
    }
  };

  const toggleShell = async () => {
    const rt = await getRuntime();
    withViewTransition(() => {
      rt.shell.toggle();
    });
  };

  const openPalette = async () => {
    const rt = await getRuntime();
    rt.palette.open();
  };

  document.getElementById('mode-toggle')?.addEventListener('click', () => {
    void toggleShell();
  });

  document.getElementById('palette-btn')?.addEventListener('click', () => {
    void openPalette();
  });

  // Restore open shell across EN/FR switch
  try {
    if (sessionStorage.getItem('shellOpen') === '1') {
      void getRuntime().then((rt) => rt.shell.open());
    }
  } catch {
    // ignore
  }

  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      void openPalette();
      return;
    }

    if (e.key === '~' || e.key === '`') {
      e.preventDefault();
      void toggleShell();
      return;
    }

    if (e.key === 'Escape') {
      if (runtimePromise) {
        void runtimePromise.then((rt) => {
          rt.palette.close();
          rt.closeGeoModal();
          if (rt.shell.isOpen()) {
            withViewTransition(() => rt.shell.close());
          }
        });
      }
    }
  });
}
```

### `src/scripts/gui.ts`
```ts
export function decodeBase64Utf8(b64: string): string {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function initThemeToggle(onDiscovery?: (id: string) => void): void {
  const btn = document.getElementById('theme-toggle') as HTMLButtonElement | null;
  if (!btn) return;

  const syncIcon = () => {
    const current = document.documentElement.getAttribute('data-theme') === 'ink' ? 'ink' : 'paper';
    const lightIcon = btn.dataset.lightIcon ?? '☀';
    const darkIcon = btn.dataset.darkIcon ?? '☾';
    btn.textContent = current === 'ink' ? lightIcon : darkIcon;
    btn.setAttribute('aria-pressed', current === 'ink' ? 'true' : 'false');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', current === 'ink' ? '#0B1018' : '#F4F2EC');
  };

  syncIcon();

  btn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') === 'ink' ? 'ink' : 'paper';
    const next = current === 'ink' ? 'paper' : 'ink';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('theme', next);
    } catch {
      // ignore
    }
    syncIcon();
    onDiscovery?.('theme');
  });
}

export function initCompetitionFilter(): void {
  const pills = document.querySelectorAll<HTMLButtonElement>('[data-role-filter]');
  const rows = document.querySelectorAll<HTMLElement>('#competitions-ledger .ledger-row');
  if (pills.length === 0 || rows.length === 0) return;

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const role = pill.dataset.roleFilter ?? 'all';
      pills.forEach((p) => p.setAttribute('aria-pressed', p === pill ? 'true' : 'false'));
      rows.forEach((row) => {
        if (role === 'all' || row.dataset.role === role) {
          row.hidden = false;
        } else {
          row.hidden = true;
        }
      });
    });
  });
}

export function initAuthorActions(): void {
  const copyBtn = document.getElementById('copy-email-btn') as HTMLButtonElement | null;
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email ?? '';
      const def = copyBtn.dataset.defaultLabel ?? 'copy email';
      const copied = copyBtn.dataset.copiedLabel ?? 'copied!';
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = `[ ${copied} ]`;
        setTimeout(() => {
          copyBtn.textContent = `[ ${def} ]`;
        }, 1800);
      } catch {
        copyBtn.textContent = `[ ${email} ]`;
      }
    });
  }

  const revealBtn = document.getElementById('reveal-phone-btn') as HTMLButtonElement | null;
  const phoneSlot = document.getElementById('phone-slot');
  if (revealBtn && phoneSlot) {
    revealBtn.addEventListener('click', () => {
      const b64 = revealBtn.dataset.phoneB64 ?? '';
      const phone = decodeBase64Utf8(b64);
      const link = document.createElement('a');
      link.href = `tel:${phone.replace(/\s+/g, '')}`;
      link.textContent = phone;
      phoneSlot.replaceChildren(link);
    });
  }
}

export function scrollToHashSection(): void {
  const hash = window.location.hash;
  if (!hash) return;
  const id = hash.replace(/^#\/?/, '');
  if (!id) return;
  const target = document.getElementById(id);
  if (target) {
    target.scrollIntoView({ block: 'start' });
  }
}

export function initScrollSpyAndHash(): void {
  const sections = Array.from(document.querySelectorAll<HTMLElement>('.man-section'));
  const tocLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-section-link]'));
  const statusLine = document.getElementById('status-line');

  const setActive = (id: string, line: string) => {
    tocLinks.forEach((a) => {
      a.setAttribute('aria-current', a.dataset.sectionLink === id ? 'true' : 'false');
    });
    if (statusLine) {
      const tpl = statusLine.dataset.template ?? 'Ln {line}, Col 1';
      statusLine.textContent = tpl.replace('{line}', line);
    }
  };

  if ('IntersectionObserver' in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            setActive(el.id, el.dataset.line ?? '1');
            break;
          }
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
  }

  window.addEventListener('hashchange', scrollToHashSection);
  scrollToHashSection();
}

export function initLangToggleSync(): void {
  const link = document.getElementById('lang-toggle') as HTMLAnchorElement | null;
  if (!link) return;

  link.addEventListener('click', (e) => {
    const targetLang = link.dataset.targetLang;
    if (targetLang) {
      try {
        localStorage.setItem('lang', targetLang);
      } catch {
        // ignore
      }
    }
    const baseHref = link.getAttribute('href') ?? '/';
    const hash = window.location.hash;
    if (hash) {
      e.preventDefault();
      window.location.href = `${baseHref}${hash}`;
    }
  });
}
```

### `tests/e2e/smoke.spec.ts`
```ts
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';
import path from 'node:path';

test.describe('No-JS rendering', () => {
  test.use({ javaScriptEnabled: false });

  test('loads /en/ and /fr/ with JS disabled and hides plain-text phone', async ({ page }) => {
    for (const lang of ['en', 'fr']) {
      const res = await page.goto(`/${lang}/`);
      expect(res?.status()).toBe(200);
      await expect(page.locator('h1')).toBeVisible();
      const html = await page.content();
      expect(html).not.toContain('[phone removed]');
      expect(html).not.toContain('[phone removed]');
      expect(html.toLowerCase()).not.toContain('gcpc');
    }
  });
});

test.describe('Interactive GUI, Shell, i18n, Theme, CV, and Accessibility', () => {
  test('EN/FR toggle preserves hash and shell mode', async ({ page }) => {
    await page.goto('/en/#/projects');
    await page.keyboard.press('~');
    await expect(page.locator('#cli-drawer')).toBeVisible();

    await page.click('#lang-toggle');
    await page.waitForURL('**/fr/#/projects');
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
    await expect(page.locator('#cli-drawer')).toBeVisible();
  });

  test('~ opens shell, ls runs, Tab completes, solve 1 -> hint -> answer 45 succeeds', async ({ page }) => {
    await page.goto('/en/');
    await page.keyboard.press('~');
    const input = page.locator('#cli-input');
    await expect(input).toBeVisible();

    await input.fill('ls');
    await input.press('Enter');
    await expect(page.locator('.cli-log')).toContainText('about.md');

    await input.fill('comp');
    await input.press('Tab');
    await expect(input).toHaveValue('competitions');

    await input.fill('solve 1');
    await input.press('Enter');
    await expect(page.locator('.cli-log')).toContainText('Puzzle #1');

    await input.fill('hint');
    await input.press('Enter');
    await expect(page.locator('.cli-log')).toContainText('Hint 1/3');

    await input.fill('answer 45');
    await input.press('Enter');
    await expect(page.locator('.cli-log')).toContainText('Correct!');
  });

  test('GUI/CLI toggle and theme persist across reload', async ({ page }) => {
    await page.goto('/en/');
    await page.click('#mode-toggle');
    await expect(page.locator('#cli-drawer')).toBeVisible();
    await page.click('#mode-toggle');
    await expect(page.locator('#cli-drawer')).toBeHidden();

    await page.click('#theme-toggle');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'ink');
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'ink');
  });

  test('CV links return valid PDFs', async ({ request }) => {
    for (const lang of ['en', 'fr']) {
      const res = await request.get(`/Mohamed_Boukra_CV_${lang}.pdf`);
      expect(res.status()).toBe(200);
      const body = await res.body();
      expect(body.subarray(0, 4).toString()).toBe('%PDF');
    }
  });

  test('passes axe accessibility audit on /en/ and /fr/ with zero serious/critical violations', async ({ page }) => {
    for (const lang of ['en', 'fr']) {
      await page.goto(`/${lang}/`);
      const results = await new AxeBuilder({ page }).analyze();
      const serious = results.violations.filter(
        (v) => v.impact === 'serious' || v.impact === 'critical'
      );
      expect(serious, `Axe violations on /${lang}/`).toEqual([]);
    }
  });

  test('captures 390px and 1440px screenshots in paper and ink themes', async ({ page }) => {
    const outDir = path.resolve(process.cwd(), 'docs/screenshots');
    fs.mkdirSync(outDir, { recursive: true });

    for (const vp of [
      { name: 'mobile-390', width: 390, height: 844 },
      { name: 'desktop-1440', width: 1440, height: 900 },
    ]) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/en/');
      await page.waitForTimeout(200);
      await page.screenshot({ path: path.join(outDir, `${vp.name}-paper.png`) });

      await page.click('#theme-toggle');
      await page.waitForTimeout(100);
      await page.screenshot({ path: path.join(outDir, `${vp.name}-ink.png`) });

      // Reset to paper
      await page.click('#theme-toggle');
    }
  });
});
```

### `.github/workflows/ci.yml`
```yaml
name: CI & Deploy

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run validate
      - run: npm run cv
      - uses: xu-cheng/latex-action@v3
        with:
          root_file: |
            cv.en.tex
            cv.fr.tex
          working_directory: cv
      - run: cp cv/cv.en.pdf public/Mohamed_Boukra_CV_en.pdf && cp cv/cv.fr.pdf public/Mohamed_Boukra_CV_fr.pdf
      - run: npm run lint
      - run: npm test
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        if: github.ref == 'refs/heads/main' && github.event_name == 'push'
        with:
          path: dist

  deploy:
    needs: verify
    if: github.ref == 'refs/heads/main' && github.event_name == 'push'
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

### Other Source & Config Files

#### `src/env.d.ts`
```ts
/// <reference types="astro/client" />

declare module '*.css';
```

#### `tsconfig.json`
```json
{
  "extends": "astro/tsconfigs/strict",
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true,
    "exactOptionalPropertyTypes": false,
    "resolveJsonModule": true,
    "types": ["node"],
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": [".astro/types.d.ts", "src/**/*", "scripts/**/*", "tests/**/*"],
  "exclude": ["dist", "node_modules"]
}
```

#### `vitest.config.ts`
```ts
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['src/**/*.test.ts', 'tests/unit/**/*.test.ts'],
    environment: 'node',
  },
  resolve: {
    alias: {
      '@': new URL('./src', import.meta.url).pathname,
    },
  },
});
```

#### `playwright.config.ts`
```ts
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  timeout: 30000,
  use: {
    baseURL: 'http://127.0.0.1:4321',
  },
  webServer: {
    command: 'npx astro preview --host 127.0.0.1 --port 4321',
    port: 4321,
    reuseExistingServer: !process.env.CI,
    timeout: 30000,
  },
});
```

#### `.gitignore`
```gitignore
# Raw owner source files (never push to GitHub)
source-materials/

# Node & Astro build outputs
node_modules/
dist/
.astro/
npm-debug.log*

# Environment files
.env
.env.*

# LaTeX temporary build files (keep *.pdf tracked)
*.aux
*.log
*.out
*.toc
*.fls
*.fdb_latexmk
*.synctex.gz

# Playwright test artifacts
playwright-report/
test-results/

# OS & editor clutter
.DS_Store
Thumbs.db
.vscode/
.idea/

MASTER_PROMPT_portfolio.md
OPEN_QUESTIONS.md
```

#### `public/robots.txt`
```text
User-agent: *
Allow: /

Sitemap: https://mohamedboukra.cv/sitemap.xml
```

---

## 6. Agent's Own Recommendations

1. **Add `public/CNAME` and reconcile domain docs (`public/CNAME`, `OPEN_QUESTIONS.md`):**
   If deploying to `https://mohamedboukra.cv` on GitHub Pages, add `public/CNAME` containing `mohamedboukra.cv` and update `OPEN_QUESTIONS.md` lines 6–7 to reflect the custom domain decision.
2. **Fix `npm run typecheck` (`package.json` line 15, `eslint.config.*`):**
   Either pin `typescript` to `~5.8`/`6.x` so `astro check` works, or drop `astro check` from `typecheck` until `@astrojs/check` supports TS 7.0; also add an `eslint.config.mjs` (or remove unused `eslint` from `devDependencies`).
3. **Wire KaTeX or remove unused dependency (`package.json` lines 22, 29; `src/data/puzzles.json`):**
   `katex` is installed and `statementKatex`/`solutionKatex` are populated, yet unused. Either render a lightweight GUI puzzle card/modal using lazy-loaded KaTeX or remove `katex` / `@types/katex`.
4. **Add `view-transition-name` CSS rules (`src/styles/manpage.css`, `src/components/ManPage.astro`):**
   Map `data-vt` attributes (or add inline/class `view-transition-name` rules) so `document.startViewTransition` in `src/scripts/app.ts` line 117 actually morphs section headings and ledger rows instead of crossfading.
5. **Clean up duplicate root files & dead code (`Mohamed_Boukra_CV_*.pdf`, `code_snapshot.md`, `src/shell/commands.ts` line 326):**
   Remove the duplicate `Mohamed_Boukra_CV_en.pdf` / `Mohamed_Boukra_CV_fr.pdf` and untracked `code_snapshot.md` from the repository root, and clean up `if (parsed.flags['download'] || true)` in `src/shell/commands.ts` line 326.

---

### Files Deferred to `PROJECT_CONTEXT_PART2.md` (Size Budget)
To keep `PROJECT_CONTEXT.md` under ~120 KB, the following 3 large files should be placed in `PROJECT_CONTEXT_PART2.md`:
- `src/data/i18n/fr.review.json` (28,496 bytes)
- `src/shell/commands.ts` (25,603 bytes)
- `src/styles/manpage.css` (14,994 bytes)
