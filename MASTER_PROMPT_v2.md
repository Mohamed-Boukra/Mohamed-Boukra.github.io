# MASTER PROMPT v2: make it alive

The structure, content, logo, colours and the idea of a background that changes per section are approved. This round fixes what feels static, faint or meaningless. Where this file conflicts with `MASTER_PROMPT_redesign.md`, this file wins.

## Rules
- Work on a new branch `v2`. **Never push or merge to `main`** (it deploys). No deployment.
- Do all phases in one go, with no per-phase reports. Commit after each phase so you can resume. One short report at the end.
- Invent no facts. Demos are illustrations and must be labelled as such.
- Everything interactive must work with touch and keyboard, have a static form under `prefers-reduced-motion`, and keep the text readable without JS.
- Each interaction must say something true about me. If it does not, leave it out.

## Phase 1: the portrait (most important)
**Quality.** The current 4.4 MB model is visibly degraded. Start again from `assets/source/avatar.glb`; never optimise an already optimised file.
- First render the untouched original and save front, 3/4 and side images as the reference. If the original itself looks bad, tell me in the report.
- Keep geometry dense on the face and hair (start around 400k triangles) and keep the texture at the source resolution, up to 4096, as high-quality WebP (90+) or KTX2 UASTC. Compress geometry with Meshopt.
- **Visual match beats file size.** Up to 15 MB is allowed. Do not strip normals or UVs. Compare renders with the reference at 2x zoom on eyes, mouth and hair.
- Use correct sRGB colour space, no tone mapping that shifts skin, soft studio lighting, antialiasing, DPR up to 2.
- Show `redesign-assets/assets/me/front.jpg` (background removed, cropped at the base of the neck) instantly and load the model afterwards. Phones may get a lighter version.

**The model is my head and neck only.** No shoulders, no body, and none of my clothes. If the GLB includes any shirt or shoulders, cut them off at the base of the neck. Never show a hard cut or a hollow underside: the bottom of the neck breaks smoothly into particles, which drift down into the background.

**No box, no drag-to-spin.** The head floats directly on the page, large (about 70% of the hero height on desktop, 45% on a phone), in the right-hand side, overlapping the last letters of the big name without covering my face. Its purpose: **one person, seen four ways.**
- Default: me, textured. The head turns towards the cursor, and towards whichever hero button or word has focus (at most 30° sideways, 12° up or down, eased). Never show the back.
- A circular **lens** follows the cursor over it and reveals another representation underneath, using shaders on the same mesh.
- The hero sentence has three interactive words. Hovering, focusing or tapping one switches the lens, and "Lock" (click) applies it to the whole head:
  - **mathematics:** triangle wireframe and vertices
  - **informatics:** me rendered in live ASCII characters
  - **artificial intelligence:** a point cloud that denoises from random noise
- On touch, drag the lens with one finger horizontally; vertical scroll must keep working.
- As I scroll to About, the head dissolves into the particles that draw the next background figure.

## Phase 2: a background you actually notice
Keep one particle system that morphs between figures. Make each figure large, sharp and recognisable: it lives in the empty side of the section, with lines and glow at 0.4 to 0.7 opacity, fading out behind text. Each has a tiny caption naming it, and reacts to the pointer.

| Section | Figure | Interaction |
|---|---|---|
| Hero | vector field with visible streamlines | cursor bends the flow |
| About | **gradient descent** on a 3D contour landscape: several glowing balls rolling down with trails | click to drop a ball |
| Journey | search tree, the frontier lighting up as I scroll | hover a node |
| Competitions | graph colouring that solves itself | click a vertex to recolour |
| Projects | neural network with pulses travelling through it | hover a project to fire its path |
| Skills | hidden (the section is its own figure) | |
| Education | Fourier epicycles drawing a curve | pointer changes the number of terms |
| Contact | particles assemble the MB logo | they scatter and return |

## Phase 3: unstructured, living content
**Skills as an embedding space.** Related skills sit close together (positions written by hand in the data). Points drift gently. Selecting one draws edges to the projects and events that used it and shows them. A search field highlights nearest skills ("teaching", "mobile", "C++"). Provide a "List view" toggle. No percentages.

**Certificates as a desk.** Certificate thumbnails lie in a loose, overlapping pile I can spread, drag and open. A "Sort by year" button animates them into the current ledger.

**Projects that demonstrate themselves.** One small live illustration each, running only when visible:
- AI Exam Scheduler: exams colouring themselves into slots until no conflicts remain, with a "shuffle" button.
- NotiBac: a flashcard appearing as an overlay on a phone; tap to flip.
- JibliM3ak: a trip drawing its route and matching a requested item.
- BEA Digital KYC: a sample blank ID being scanned into fields (no real data).
- Afrah: a phone UI cycling through Arabic, English and French, with right-to-left layout.
Base each one on the existing project descriptions. Do not show features the project does not have.

**Beyond work.** A small chessboard where the visitor moves a knight; landing on marked squares reveals each interest. All four are also readable as text.

**Remove "Other repositories"** from the site, the terminal and the CV. Keep the data with a hidden flag.

**Small life:** numbers count up, the header shows reading progress, buttons react to the pointer, and section headings have their own entrances. Keep it restrained.

## Phase 4: a real terminal
Rebuild it with **xterm.js** (lazy-loaded), full screen (`100dvh`), with no card, rounded corners, chips or website styling.
- Opening plays a short, skippable SSH login: `ssh guest@mohamedboukra`, connection lines, message of the day, last login. Then the prompt `guest@mohamed:~$`.
- Font: **Ubuntu Mono** (self-hosted). Background `#0C0C0C`, text `#CCCCCC`, standard ANSI colours: green user@host, blue directories, red errors. Block cursor. The same in both site themes.
- Behaves like a shell: Tab completion, up/down history, `Ctrl+R`, `Ctrl+C`, `Ctrl+L`, pipes, real error messages (`bash: foo: command not found`), `exit` or `logout` to return.
- Commands: `ls -la`, `cd`, `cat`, `less`, `tree`, `grep -r`, `find`, `head`, `history`, `man`, `whoami`, `uname -a`, `clear`.
- Portfolio through real commands:
  - `neofetch`: ASCII portrait made from my photo beside my facts
  - `git log --graph --career`: my journey with its two branches
  - `ps aux`: my current roles as running processes
  - `apt list --installed`: skills
  - `./exam-scheduler --demo`: the solver runs in text
  - `systemctl status coaching`
  - `tail -f journey.log`
  - `ssh project@notibac` (same for each project): opens that project's "server"
  - `sudo hire mohamed`: opens the contact flow
  - `theme`, `lang`, `cv`, `open <file>`
- `help` lists everything. On phones, add only a slim key row (Tab, up, down, Ctrl+C).

## Done when
- The portrait matches the reference renders and no box surrounds it and no shirt or hard neck edge is visible.
- A visitor notices each background figure without being told.
- Skills, certificates and projects each respond to the visitor.
- Smooth on a mid-range phone: pause every off-screen canvas; load three.js and xterm.js only when needed; initial JS and CSS under 150 KB gzipped (model excluded).
- Validate, typecheck, lint, unit, e2e and axe pass. Report Lighthouse mobile scores.
- Take screenshots of every section and check them yourself for overlaps, faint figures and blurry portrait before reporting.
