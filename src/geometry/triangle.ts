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
