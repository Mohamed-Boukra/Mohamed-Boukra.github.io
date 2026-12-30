/**
 * The skills as a night sky: one constellation per group. Pointing at a star draws lines to the skills used with it;
 * choosing a project pulls its skills into orbit around its name.
 */
interface Star {
  el: HTMLButtonElement;
  group: number;
  uses: string[];
  x: number;
  y: number;
  vx: number;
  vy: number;
  homeX: number;
  homeY: number;
  phase: number;
  /** Width of the button, label included. */
  size: number;
}

export function initSkillSky(): void {
  const sky = document.getElementById('skill-sky');
  const view = document.getElementById('skill-sky-view');
  const list = document.getElementById('skill-list-view');
  const switcher = document.getElementById('skill-switch');
  const svg = sky?.querySelector('svg');
  const sun = document.getElementById('sky-sun');
  const note = document.getElementById('sky-note');
  if (!sky || !view || !list || !switcher || !svg || !sun || !note) return;

  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const labels = Array.from(sky.querySelectorAll<HTMLElement>('[data-sky-label]'));
  const projectButtons = Array.from(view.querySelectorAll<HTMLButtonElement>('[data-sky-project]'));
  const stars: Star[] = Array.from(sky.querySelectorAll<HTMLButtonElement>('.sky-star')).map((el, i) => ({
    el,
    group: Number(el.dataset.skyGroup),
    uses: (el.dataset.uses ?? '').split(' ').filter(Boolean),
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    homeX: 0,
    homeY: 0,
    phase: i * 1.7,
    size: 0,
  }));

  const lineTo = (kind: string) => {
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('class', kind);
    svg.append(line);
    return line;
  };
  // Neighbours in a group are joined; the coral lines are reused for whichever star is chosen
  const joints = stars.flatMap((a, i) => {
    const b = stars[i + 1];
    return b && b.group === a.group ? [{ a, b, line: lineTo('sky-joint') }] : [];
  });
  const threads = stars.map((star) => ({ star, line: lineTo('sky-thread') }));

  let project = '';
  let chosen: Star | null = null;
  let frame = 0;
  let time = 0;
  let width = 0;
  let height = 0;
  let onScreen = false;

  const layout = () => {
    width = sky.clientWidth;
    if (!width) return;
    const stacked = width < 760;
    const rowOf = [0, 0, 0, 0];
    const counts = labels.map((_, g) => stars.filter((s) => s.group === g).length);
    const step = stacked ? 40 : 38;
    const blockHeight = (n: number) => 58 + n * step;
    const tops: number[] = [];
    if (stacked) counts.reduce((y, n, g) => ((tops[g] = y), y + blockHeight(n) + 12), 0);
    else [0, 1, 2, 3].forEach((g) => (tops[g] = g < 2 ? 0 : Math.max(blockHeight(counts[0]!), blockHeight(counts[1]!)) + 20));
    height = project && stacked ? 540 : Math.max(...counts.map((n, g) => tops[g]! + blockHeight(n)));
    sky.style.height = `${height}px`;
    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);

    const blockWidth = stacked ? width : width / 2;
    const left = (g: number) => (stacked || g % 2 === 0 ? 0 : blockWidth);
    labels.forEach((l, g) => (l.style.transform = `translate(${left(g)}px, ${tops[g]}px)`));
    for (const s of stars) {
      const row = rowOf[s.group]!++;
      const wobble = Math.sin((row + 1) * 2.3 + s.group * 1.9);
      const side = row % 2 ? 0.5 : 0.03;
      s.homeX = left(s.group) + 22 + blockWidth * (side + (stacked ? 0.02 : 0.055) * (1 + wobble));
      s.homeY = tops[s.group]! + 58 + row * step + 10;
      s.size = s.el.offsetWidth;
    }
  };

  const centreY = () => Math.min(height / 2, 270);
  const target = (s: Star, orbit: Star[]): [number, number] => {
    const at = orbit.indexOf(s);
    if (at >= 0) {
      // Starting angles that never put a skill level with the project name in the middle
      const n = orbit.length;
      const angle = -Math.PI / 2 + ((at + (n % 4 === 0 ? 0.5 : 0)) / n) * Math.PI * 2 + (still ? 0 : Math.sin(time * 0.5) * 0.05);
      const half = s.size / 2;
      const x = width / 2 + Math.cos(angle) * Math.min(width * 0.36, 420) - half + 22;
      // On phones, neighbours at the top and bottom would touch, so every other one sits closer in
      const inner = width < 760 && at % 2 === 0 && Math.abs(Math.sin(angle)) > 0.6 ? 0.74 : 1;
      return [Math.max(22, Math.min(width - s.size + 22, x)), centreY() + Math.sin(angle) * inner * Math.min(height * 0.4, 215)];
    }
    if (still) return [s.homeX, s.homeY];
    return [s.homeX + Math.sin(time * 0.5 + s.phase) * 5, s.homeY + Math.cos(time * 0.4 + s.phase * 1.3) * 4];
  };

  const draw = () => {
    const orbit = project ? stars.filter((s) => s.uses.includes(project)) : [];
    for (const s of stars) {
      const [tx, ty] = target(s, orbit);
      if (still) [s.x, s.y] = [tx, ty];
      else {
        s.vx = (s.vx + (tx - s.x) * 0.03) * 0.8;
        s.vy = (s.vy + (ty - s.y) * 0.03) * 0.8;
        s.x += s.vx;
        s.y += s.vy;
      }
      s.el.style.transform = `translate(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px) translate(-22px, -50%)`;
    }
    const place = (line: SVGLineElement, x1: number, y1: number, x2: number, y2: number) => {
      line.setAttribute('x1', x1.toFixed(1));
      line.setAttribute('y1', y1.toFixed(1));
      line.setAttribute('x2', x2.toFixed(1));
      line.setAttribute('y2', y2.toFixed(1));
    };
    for (const { a, b, line } of joints) place(line, a.x, a.y, b.x, b.y);
    const from = chosen;
    for (const { star, line } of threads) {
      const together = from && star !== from && star.uses.some((u) => from.uses.includes(u));
      line.style.opacity = project ? (orbit.includes(star) ? '0.45' : '0') : together ? '1' : '0';
      if (project) place(line, width / 2, centreY(), star.x, star.y);
      else if (from) place(line, from.x, from.y, star.x, star.y);
    }
  };

  const loop = () => {
    time += 0.016;
    draw();
    frame = onScreen && !view.hidden ? requestAnimationFrame(loop) : 0;
  };
  const wake = () => {
    if (still) draw();
    else if (!frame && onScreen && !view.hidden) frame = requestAnimationFrame(loop);
  };

  const paint = () => {
    sky.classList.toggle('has-project', Boolean(project));
    sky.classList.toggle('has-chosen', Boolean(chosen) && !project);
    for (const s of stars) {
      const near = chosen && (s === chosen || s.uses.some((u) => chosen!.uses.includes(u)));
      s.el.classList.toggle('is-lit', project ? s.uses.includes(project) : Boolean(near));
    }
    note.textContent = chosen?.el.dataset.note ?? note.dataset.hint ?? '';
    wake();
  };
  const choose = (s: Star | null) => {
    if (chosen === s) return;
    chosen = s;
    paint();
  };

  for (const s of stars) {
    s.el.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && choose(s));
    s.el.addEventListener('focus', () => choose(s));
    s.el.addEventListener('click', () => choose(s));
  }
  sky.addEventListener('pointerleave', (e) => e.pointerType === 'mouse' && choose(null));
  projectButtons.forEach((btn) =>
    btn.addEventListener('click', () => {
      project = btn.dataset.skyProject ?? '';
      chosen = null;
      projectButtons.forEach((b) => {
        b.classList.toggle('is-active', b === btn);
        b.setAttribute('aria-pressed', String(b === btn));
      });
      sun.textContent = project ? btn.textContent : '';
      layout();
      paint();
    })
  );

  const buttons = Array.from(switcher.querySelectorAll<HTMLButtonElement>('button'));
  buttons.forEach((btn) =>
    btn.addEventListener('click', () => {
      const asSky = btn.dataset.skillView === 'sky';
      list.hidden = asSky;
      view.hidden = !asSky;
      buttons.forEach((b) => {
        b.classList.toggle('is-active', b === btn);
        b.setAttribute('aria-pressed', String(b === btn));
      });
      if (!asSky) return;
      layout();
      // Every star flies out from the middle the first time
      if (!still && stars.every((s) => s.x === 0)) for (const s of stars) [s.x, s.y] = [width / 2, height / 2];
      onScreen = true;
      paint();
    })
  );
  switcher.hidden = false;

  new IntersectionObserver(([entry]) => {
    onScreen = Boolean(entry?.isIntersecting);
    wake();
  }).observe(sky);
  window.addEventListener('resize', () => {
    if (view.hidden) return;
    layout();
    wake();
  }, { passive: true });
}
