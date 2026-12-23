# MASTER PROMPT v3: go back, then improve gently

`v2` is rejected except for the terminal. This file replaces `MASTER_PROMPT_v2.md`.

## Rules
- Find the last commit **before** any v2 work (the finished first redesign). Create branch `v3` from it. Keep `v2` untouched.
- From `v2`, bring over only the terminal and, if it exists there, the latest `public/models/avatar.glb`.
- The main page stays as in the first redesign. **Do not replace, restructure or reinvent any section** unless listed below.
- Never push or merge to `main`, and never deploy.
- Do everything in one go, commit per step, one short report at the end.

## 1. Background: the old one, stronger
Restore the first redesign's `background.ts`: the same shapes, the same morphing between sections, the same reaction to the mouse. Do **not** use v2's graphs, trees, landscapes or game-like figures.
Only enhance it: larger shapes placed in the empty space, somewhat more points and connecting lines, higher contrast, smoother morphs, and a clearer (still gentle) deformation around the cursor. It must stay calm and never compete with text.
No captions or labels anywhere, including the "Vector flow field" box at the bottom right.

## 2. Hero: my picture, not the 3D model
Use `redesign-assets/assets/me/front.jpg` (the image that showed while the model was loading) as the permanent hero portrait, background removed, sharp, no box.
Make it more than an image:
- Three thin elliptical **orbits** circle my head in depth, passing behind and in front of it, carrying small symbols: mathematics (∑, π, a triangle), informatics ({ }, </>, 0 1), AI (small connected nodes). Slow, elegant, never crossing my eyes or mouth.
- Hovering or focusing a highlighted word in the intro speeds up and lights its orbit, and reveals a circular lens on the photo: a triangle mesh for mathematics, ASCII characters for informatics, points for AI. All computed in 2D from the photo.
- The portrait tilts very slightly with the cursor. Static under reduced motion.

## 3. The 3D head, used elsewhere
The model looks stylised, so use it where that is a strength:
- **Contact:** the head drawn only as a fine point cloud and wireframe (no skin texture). It looks towards the pointer, turns to the email button when that is hovered, and nods once when the email is copied. Load it only when Contact is near.
- **Terminal:** `./head` renders the head rotating in real-time ASCII, like `donut.c`. `q` or Ctrl+C stops it.
- **404 page:** the same point-cloud head, looking around as if lost, with a link home.

## 4. Certificates and skills
On the main page, restore both **exactly** as in the first redesign. Remove the certificate pile, the skill map and the chessboard entirely from the main page.
Add one quiet link under each:

**Explore certificates** → `/en/explore/certificates` (and `/fr/`): a gallery corridor. Scrolling walks forward through the years, certificates hang as framed pieces on both sides with depth and soft light, and selecting one brings it forward, large and sharp, with its role and event. Pre-render every certificate to a high-resolution WebP; no blurry thumbnails or embedded PDF viewer. A grid button and keyboard navigation are available. CSS 3D is enough.

**Explore skills** → `/en/explore/skills` (and `/fr/`): a full-screen constellation. Related skills cluster together; selecting one draws lines to the projects and events that prove it and shows them beside it; a search field highlights the nearest matches. No percentages.

Both pages use the site's header, colours and type, and have an obvious way back to the exact place I left.

## 5. Keep removed
"Other repositories" stays hidden.

## 6. Terminal (keep v2's, make it richer)
**Fix first:** after `exit`, reopening shows no prompt. Reopening must always give a fresh prompt and accept input. Add an e2e test: open, `exit`, reopen, `ls`, three times.

Make it behave like a Linux machine:
- File system: `/home/mohamed/{projects,certificates,journey,skills}`, `/etc/motd`, `/var/log/journey.log`, `/usr/bin`.
- `help` is grouped and aligned: Files, Text, System, Network, Portfolio. Every command has a `man` page and `--help`.
- Add, where not already present: `pwd`, `wc`, `sort`, `uniq`, `tail`, `which`, `file`, `stat`, `du`, `df`, `free`, `uptime`, `date`, `who`, `finger mohamed`, `id`, `env`, `alias`, `kill`, `chmod`, `ping`, `curl`, `ip a`, `journalctl`, `crontab -l`, `fortune`.
- Output is formatted like the real tools: aligned columns, permissions, sizes, dates. Real flags (`ls -lah`, `grep -rin`, `head -n 5`), pipes, `&&`, `;`, globbing, correct errors.
- System figures are clearly playful about my real life; invent no achievements.

## Done when
- Next to the first redesign, the main page looks the same except: stronger background, new hero portrait, contact head, two "Explore" links.
- Screenshot every section and both explore pages, desktop and mobile, light and dark, and check them yourself.
- Validate, typecheck, lint, unit, e2e, axe and budgets pass.
