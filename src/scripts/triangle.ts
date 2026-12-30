import { construct, layout, START, VIEW, type Corners, type Shape } from '../lib/triangle';

/** Makes the figure in About draggable, by pointer or arrow keys. */
export function initTriangle(): void {
  const figure = document.getElementById('triangle');
  const svg = figure?.querySelector('svg');
  const message = document.getElementById('triangle-message');
  if (!figure || !svg || !message) return;

  const messages = JSON.parse(figure.dataset.messages ?? '{}') as Record<Shape, string>;
  const parts = new Map(Array.from(svg.querySelectorAll<SVGElement>('[data-part]')).map((el) => [el.dataset.part!, el]));
  const corners = START.map((p) => ({ ...p })) as Corners;
  let shape: Shape = 'plain';

  const moveCorner = (i: number, x: number, y: number) => {
    const next = corners.map((p) => ({ ...p })) as Corners;
    next[i] = {
      x: Math.min(VIEW.width - VIEW.margin, Math.max(VIEW.margin, x)),
      y: Math.min(VIEW.height - VIEW.margin, Math.max(VIEW.margin, y)),
    };
    const k = construct(next);
    if (!k) return; // nearly flat: keep the last good triangle
    corners[i] = next[i]!;
    for (const [name, attrs] of Object.entries(layout(corners, k))) {
      const el = parts.get(name);
      if (el) for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
    }
    if (k.shape !== shape) {
      shape = k.shape;
      message.textContent = messages[shape];
      figure.dataset.shape = shape;
    }
  };

  svg.querySelectorAll<SVGGElement>('[data-corner]').forEach((handle) => {
    const i = Number(handle.dataset.corner);
    let grab = { x: 0, y: 0 };
    const toSvg = (e: PointerEvent) => {
      const r = svg.getBoundingClientRect();
      return { x: ((e.clientX - r.left) / r.width) * VIEW.width, y: ((e.clientY - r.top) / r.height) * VIEW.height };
    };
    handle.addEventListener('pointerdown', (e) => {
      const p = toSvg(e);
      grab = { x: corners[i]!.x - p.x, y: corners[i]!.y - p.y };
      handle.setPointerCapture(e.pointerId);
      figure.classList.add('is-used');
    });
    handle.addEventListener('pointermove', (e) => {
      if (!handle.hasPointerCapture(e.pointerId)) return;
      const p = toSvg(e);
      moveCorner(i, p.x + grab.x, p.y + grab.y);
    });
    handle.addEventListener('keydown', (e) => {
      const step = e.shiftKey ? 2 : 10;
      const by = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
      if (!by) return;
      e.preventDefault();
      figure.classList.add('is-used');
      moveCorner(i, corners[i]!.x + by[0]!, corners[i]!.y + by[1]!);
    });
  });

  // Pointing at a legend line singles out its three points
  figure.querySelectorAll<HTMLElement>('[data-highlight]').forEach((li) => {
    li.addEventListener('pointerenter', () => (figure.dataset.highlight = li.dataset.highlight));
    li.addEventListener('pointerleave', () => delete figure.dataset.highlight);
  });

  // The construction draws itself the first time it is seen
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  figure.classList.add('is-waiting');
  new IntersectionObserver(
    (entries, observer) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      figure.classList.replace('is-waiting', 'is-drawing');
      observer.disconnect();
    },
    { threshold: 0.35 }
  ).observe(figure);
}
