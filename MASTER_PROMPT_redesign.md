# MASTER PROMPT: Redesign of Mohamed Boukra's portfolio

You are redesigning the portfolio in this repository. Read this whole file and `PROJECT_CONTEXT.md` before touching code. This file overrides `MASTER_PROMPT_portfolio.md` and any earlier design decision.

## 0. How to work
- Create a branch `redesign`. Never force-push. Do not deploy or merge until I approve.
- Work in the phases of section 11. **Stop after each phase**, show screenshots (desktop 1440px and mobile 390px, light and dark), and wait for my answer.
- Screenshot and criticise your own work before showing it. Fix overlaps, weak contrast, cramped spacing and anything that looks like a template.
- **Keep** the engineering: Astro, strict TypeScript, JSON data + Zod, EN/FR parity, evidence files, CV pipeline, phone obfuscation, SEO, tests, CI.
- **Replace** the presentation layer completely. Rebuild components and CSS from zero. Do not restyle the old man page.
- If something here is impossible or contradicts the data, say so. Do not silently simplify it.

## 1. What to delete
- The whole man-page concept: the name `mohamed(1)`, NAME/SYNOPSIS headings, line numbers, line gutter, bottom status bar, `Ln x, Col 1`.
- The triangle / nine-point-circle widget, the `geo` modal and command, the puzzles (`solve`, `hint`, `answer`, `reveal`), the discovery counter and the easter eggs.
- The blueprint grid background and both current palettes (no yellow, amber or gold anywhere).
- Remove the matching code, data, tests and unused packages (including KaTeX if unused).

## 2. Concept: "From noise to structure"
Mohamed works in AI and mathematics. The site's one idea: **scattered points organise themselves into structure**, like a diffusion model denoising, or a solver finding a proof. It appears in exactly three places: the 3D portrait, the background and the logo. Everything else is calm, precise, editorial typography. It must be understandable without explanation.

The main portfolio is the priority. The terminal is a secondary extra.

## 3. Visual system
| Token | Light | Dark |
|---|---|---|
| bg | `#EEF1F7` | `#0E1030` |
| surface | `#FFFFFF` | `#171A45` |
| ink | `#141833` | `#ECEEFF` |
| muted | `#525A7A` | `#A6ABD1` |
| primary | `#2F3CE0` | `#8B95FF` |
| spark (graphics, active state) | `#FF5A4E` | `#FF7A6E` |
| spark-text (small coral text) | `#C2332A` | `#FF9A90` |

- Fonts (self-hosted with Fontsource): **Bricolage Grotesque** for headings, **Instrument Sans** for text, JetBrains Mono **only inside the terminal and code**.
- Hero name is very large: `clamp(3.5rem, 10vw, 8.5rem)`, tight leading. Body 17 to 19px, maximum 68 characters per line.
- 12-column grid, left aligned, generous space, deliberate asymmetry.
- Avoid: rows of identical rounded cards, gradient blobs, glassmorphism, tiny uppercase labels above headings, one highlighted word in a headline, emoji as icons, skill percentage bars.
- All text must pass WCAG AA.

## 4. Logo
Use `logo-mark.svg` (provided). It is an **M** for Mohamed drawn as a graph (nodes and edges: combinatorics and neural networks). The same shape rotated is a **Σ** (mathematics). The coral centre node is the spark.
- Put the SVG inline so it follows the theme. Wordmark: "Mohamed Boukra" in Bricolage Grotesque 600.
- Intro (once per session, under 1.2s, skippable): nodes appear, edges draw, the Σ rotates into M.
- Hover in the header: rotate to Σ and back.
- Generate from it: favicon SVG + 32px PNG, apple-touch-icon 180px, 512px icon, OG images, CV header, terminal ASCII banner.

## 5. Moving background
One full-page `<canvas>` behind the content, a particle field that changes with the section in view:
- Hero: free drifting flow field.
- Education: aligns into a lattice.
- Experience: links into a path.
- Projects: clusters into a small network.
- Contact: converges into the M logo.

Transitions morph smoothly. Particles near the cursor bend away gently. Keep it faint behind text (opacity about 0.15 to 0.35). No library needed. About 900 particles desktop, 300 mobile, DPR capped at 2, paused when the tab is hidden, static frame under `prefers-reduced-motion`.

## 6. The 3D portrait (hero centrepiece)
Source images are in `assets/me/`: `front.jpg`, `left.jpg`, `right.jpg`, `back.jpg`. They are renders of me.

**Primary path:** use `public/models/avatar.glb`, which I will generate from those four views. Optimise it with `gltf-transform` (Draco or Meshopt geometry, WebP textures, target under 3 MB). Render with three.js:
1. Points sampled from the mesh surface start as random noise.
2. Over about 1.8s they settle into my head and shoulders.
3. They cross-fade into the textured model.
4. The model turns slightly towards the cursor. Drag rotates it, with limits of ±70° so weak back details stay secondary. Touch: horizontal drag only, so page scroll still works.
5. Scrolling out of the hero dissolves it back into points.

**Fallback, if the GLB is missing:** remove the background from `front.jpg`, estimate a depth map (Depth Anything V2), and render a 2.5D coloured point portrait with the same assembly animation and small cursor parallax. Do **not** fake a 360° turn by cross-fading the four photos.

Never alter my face or clothes. Lazy-load three.js, show a still of `front.jpg` with the background removed while loading and when WebGL is unavailable, and give it real alt text.

## 7. Page structure
Simple sticky header: logo, section links, `EN/FR`, theme, `Terminal`, `Download CV`.

1. **Hero:** name, Arabic name محمد بوكرع, 3D portrait, the intro text, buttons "See my work" and "Download CV".
2. **About:** short story plus a few real numbers computed only from `verified` entries. Include spoken languages (Arabic native, English, French).
3. **Journey (the signature section):** a path that draws itself as I scroll: contestant → trainer and organiser → coach → head of external relations. Each node opens its events and certificates. Informatics and maths are two branches of one graph. This replaces the game: it tells a true story.
4. **Competitions and certificates:** filterable by role, grouped by year, certificate opens in a lightbox.
5. **Projects:** featured ones large, each with its own layout showing problem, what I did, stack, team size, links. Then community work, then other repos compactly.
6. **Education.**
7. **Skills:** grouped by use, linked to the projects that prove them.
8. **Beyond work:** interests from `identity.json`.
9. **Contact:** email with copy button, GitHub, LinkedIn, click-to-reveal phone.

## 8. Motion
- Hero load: logo, then name revealed line by line, then portrait assembly, then buttons.
- Scrolling: headings reveal through a mask; list items stagger briefly; the Journey path draws with scroll position; project visuals move with slight parallax. Vary the motion by content instead of using one fade-up everywhere.
- Scrolling **back up** must replay reveals gracefully.
- Use CSS plus GSAP ScrollTrigger (or Motion One). No scroll hijacking. 60fps, only transform, opacity and canvas.
- Content must be fully visible without JS and under reduced motion.

## 9. Terminal (secondary)
A drawer opened by the header button, `~` or `Ctrl/Cmd+K`. Black-green: bg `#07120D`, text `#D7FBE8`, accent `#5CF2A0`, the same in both site themes. Commands only: `help, about, ls, cd, cat, projects, competitions, skills, contact, cv, theme, lang, clear, exit`. Clickable suggestions for people who do not type. It reads the same JSON data. Remove the separate command palette.

## 10. Content
**Source of truth:** `src/data/`. Include every verified item. Rewrite the wording to be clear and confident in EN and FR, without inflating anything.

Checklist (compare with the data; list every mismatch and ask me, do not guess):
- ENSIA, AI engineering, 3rd year, Sept 2024 to June 2029.
- Head of external relations, Algerian Mathematical Olympiad, since Sept 2026.
- Math olympiad: team member Feb 2023 to June 2024, then coach/staff. Informatics olympiad: member since Sept 2023, coach since Oct 2024.
- A2SV Computer Science Trainee, part-time, Jan to Aug 2026, consistently 2nd in my group in weekly contests.
- Certificates: OFM 2024 (contestant), OFM 2026 (observer), 10th IGO, 12th EMC (Dec 2023), NAOI 2025 (problem selection committee, invigilator), AOA Rising Stars 2025 (trainer), ALMO 2025 (corrector, organiser, problem selection committee, coach), TechnoCraft 2026. BMO participant (certificate to come).
- Projects: BEA Digital KYC (TechnoCraft 2026, 2nd place, team of 4), AI Exam Scheduler (team of 6; my parts: CSP, genetic algorithm, ENSIA dataset, backend), NotiBac (Flutter + Kotlin overlay flashcards), JibliM3ak (team of 4; my pages: dashboard, announceTrip, requestItem), Afrah (Flutter, Firebase, Provider, AR/EN/FR), the C++/Qt library system only if I confirm its status.
- Community: co-founder of BAC World, co-owner of Academic Horizon Hub, helped with the AMO Discord server.

Rules: never mention GCPC. Never claim medals. Use certificate role names exactly; do not turn them into "problem author". Keep `needs-details` items hidden.

Hero text draft:
- EN: "I study artificial intelligence at ENSIA and coach Algeria's next olympiad students in mathematics and informatics."
- FR: « J’étudie l’intelligence artificielle à l’ENSIA et j’entraîne la relève algérienne des olympiades de mathématiques et d’informatique. »

## 11. Phases
1. **Audit and plan:** list what you delete and keep, content mismatches, and a wireframe per section.
2. **Design foundation:** tokens, fonts, logo, header, hero layout, static sections with real content.
3. **Background and 3D portrait.**
4. **Scroll animation and Journey path.**
5. **Terminal.**
6. **CV and assets:** restyle the LaTeX CV and print pages with the logo and primary colour (printer friendly), favicons, OG images.
7. **Quality:** update tests; run validate, unit, e2e, axe and budgets; fix `astro check` (use a supported TypeScript version); add an ESLint config; remove `|| true` in `commands.ts`; delete duplicate root PDFs and `code_snapshot.md` after asking; ask me whether I own `mohamedboukra.cv` before adding `public/CNAME`.

## 12. Definition of done
- A stranger knows who I am and what I do within 5 seconds.
- Nothing decorative is left unexplained by the concept in section 2.
- Initial JS and CSS stay under 120 KB gzipped; 3D loads lazily.
- Lighthouse on mobile: performance ≥ 90, accessibility ≥ 95.
- Works on a 360px phone, with a keyboard, without JS, and with reduced motion.
