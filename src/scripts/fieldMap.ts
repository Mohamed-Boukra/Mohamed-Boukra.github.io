import { keepInside, MAP, place, REACH, START, weightsAt, type Point } from '../lib/fieldMap';

/** Visitors drag the head around the three fields; whatever it comes close to opens. */
export function initFieldMap(): void {
  const map = document.getElementById('fieldmap');
  const svg = map?.querySelector('svg');
  const head = document.getElementById('map-head');
  const view = document.getElementById('map-head-view');
  const count = map?.querySelector<HTMLElement>('[data-map-count]');
  if (!map || !svg || !head || !view || !count) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pulls = Array.from(map.querySelectorAll<SVGLineElement>('[data-pull]'));
  const corners = Array.from(map.querySelectorAll<SVGTextElement>('[data-corner]'));
  const panels = Array.from(map.querySelectorAll<HTMLElement>('[data-map-panel]'));
  const prompt = map.querySelector<HTMLElement>('[data-map-prompt]')!;
  const done = map.querySelector<HTMLElement>('[data-map-done]')!;
  const places = Array.from(map.querySelectorAll<SVGGElement>('[data-place]')).map((el) => ({
    el,
    key: el.dataset.place!,
    x: Number(el.dataset.x),
    y: Number(el.dataset.y),
    found: false,
  }));

  let at: Point = place(START);
  let target: Point = at;
  let current = '';
  let frame = 0;
  map.classList.add('is-live');

  const nearest = (list: typeof places) =>
    list.reduce<{ p: (typeof places)[number]; d: number } | null>((best, p) => {
      const d = Math.hypot(p.x - at.x, p.y - at.y);
      return !best || d < best.d ? { p, d } : best;
    }, null);

  const showCount = () => {
    const found = places.filter((p) => p.found).length;
    count.textContent = (map.dataset.found ?? '').replace('{n}', String(found)).replace('{total}', String(places.length));
    done.hidden = found < places.length;
  };

  const draw = () => {
    head.setAttribute('transform', `translate(${at.x.toFixed(1)} ${at.y.toFixed(1)})`);
    weightsAt(at).forEach((w, i) => {
      const share = Math.max(0, w);
      pulls[i]!.setAttribute('x1', at.x.toFixed(1));
      pulls[i]!.setAttribute('y1', at.y.toFixed(1));
      pulls[i]!.style.strokeWidth = String(1 + share * 7);
      corners[i]!.style.opacity = String(0.55 + Math.min(0.45, share * 0.75));
    });

    // The head looks at the closest thing not found yet: that is the hint
    const look = nearest(places.filter((p) => !p.found))?.p;
    const turn = (v: number, steps: number) => Math.round(((Math.max(-1, Math.min(1, v / 110)) + 1) / 2) * steps);
    const col = look ? turn(look.x - at.x, 8) : 4;
    const row = look ? turn(look.y - at.y, 4) : 2;
    view.setAttribute('viewBox', `${col * 320} ${row * 320} 320 320`);

    const close = nearest(places);
    if (!close || close.d > REACH || close.p.key === current) return;
    current = close.p.key;
    close.p.found = true;
    prompt.hidden = true;
    places.forEach((p) => {
      p.el.classList.toggle('is-found', p.found);
      p.el.classList.toggle('is-current', p.key === current);
    });
    panels.forEach((panel) => (panel.hidden = panel.dataset.mapPanel !== current));
    showCount();
  };

  const step = () => {
    at = { x: at.x + (target.x - at.x) * 0.2, y: at.y + (target.y - at.y) * 0.2 };
    if (Math.hypot(target.x - at.x, target.y - at.y) < 0.4) at = target;
    draw();
    frame = at === target ? 0 : requestAnimationFrame(step);
  };
  const moveTo = (p: Point) => {
    target = keepInside(p);
    if (reducedMotion) {
      at = target;
      draw();
    } else if (!frame) frame = requestAnimationFrame(step);
  };

  const toMap = (e: PointerEvent): Point => {
    const r = svg.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * MAP.width, y: ((e.clientY - r.top) / r.height) * MAP.height };
  };
  head.addEventListener('pointerdown', (e) => {
    head.setPointerCapture(e.pointerId);
    map.classList.add('is-used');
  });
  head.addEventListener('pointermove', (e) => {
    if (head.hasPointerCapture(e.pointerId)) moveTo(toMap(e));
  });
  // Clicking anywhere, or choosing a dot with the keyboard, calls the head over
  svg.addEventListener('click', (e) => {
    if ((e.target as Element).closest('.map-head')) return;
    const own = places.find((p) => p.el.contains(e.target as Node));
    map.classList.add('is-used');
    moveTo(own ?? toMap(e as PointerEvent));
  });
  places.forEach((p) =>
    p.el.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      map.classList.add('is-used');
      moveTo(p);
    })
  );
  // Links into the journey also select the matching line of the timeline
  map.querySelectorAll<HTMLElement>('[data-open-score]').forEach((link) => {
    link.addEventListener('click', () => {
      document.querySelector<HTMLElement>(`[data-score="${link.dataset.openScore}"]`)?.click();
    });
  });

  showCount();
  draw();
}
