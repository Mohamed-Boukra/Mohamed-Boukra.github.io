export interface Point {
  x: number;
  y: number;
}
export type Corners = [Point, Point, Point];

/** Drawing area of the figure, in SVG units. */
export const VIEW = { width: 480, height: 440, margin: 34 };
export const START: Corners = [
  { x: 146, y: 58 },
  { x: 70, y: 352 },
  { x: 410, y: 318 },
];

export type Shape = 'equilateral' | 'right' | 'obtuse' | 'isosceles' | 'plain';

export interface Construction {
  O: Point;
  G: Point;
  H: Point;
  /** Centre of the nine-point circle */
  N: Point;
  R: number;
  midpoints: Corners;
  feet: Corners;
  /** Midpoints between each corner and H */
  halves: Corners;
  shape: Shape;
}

export const distance = (p: Point, q: Point) => Math.hypot(p.x - q.x, p.y - q.y);
const middle = (p: Point, q: Point): Point => ({ x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 });

function foot(p: Point, a: Point, b: Point): Point {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const t = ((p.x - a.x) * dx + (p.y - a.y) * dy) / (dx * dx + dy * dy);
  return { x: a.x + t * dx, y: a.y + t * dy };
}

function shapeOf([a, b, c]: Corners): Shape {
  const [s, m, l] = [distance(b, c), distance(c, a), distance(a, b)].sort((x, y) => x - y) as [number, number, number];
  if ((l - s) / l < 0.03) return 'equilateral';
  const cos = (s * s + m * m - l * l) / (2 * s * m);
  if (Math.abs(cos) < 0.02) return 'right';
  if (cos < 0) return 'obtuse';
  if ((m - s) / m < 0.012 || (l - m) / l < 0.012) return 'isosceles';
  return 'plain';
}

/** Everything the figure draws, or null when the corners are too close to one line. */
export function construct(corners: Corners): Construction | null {
  const [a, b, c] = corners;
  const cross = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
  const longest = Math.max(distance(a, b), distance(b, c), distance(c, a));
  if (Math.abs(cross) / longest < 45) return null; // smallest height, in SVG units

  const bx = b.x - a.x;
  const by = b.y - a.y;
  const cx = c.x - a.x;
  const cy = c.y - a.y;
  const O: Point = {
    x: a.x + (cy * (bx * bx + by * by) - by * (cx * cx + cy * cy)) / (2 * cross),
    y: a.y + (bx * (cx * cx + cy * cy) - cx * (bx * bx + by * by)) / (2 * cross),
  };
  const G: Point = { x: (a.x + b.x + c.x) / 3, y: (a.y + b.y + c.y) / 3 };
  const H: Point = { x: 3 * G.x - 2 * O.x, y: 3 * G.y - 2 * O.y };
  return {
    O,
    G,
    H,
    N: middle(O, H),
    R: distance(O, a),
    midpoints: [middle(b, c), middle(c, a), middle(a, b)],
    feet: [foot(a, b, c), foot(b, c, a), foot(c, a, b)],
    halves: [middle(a, H), middle(b, H), middle(c, H)],
    shape: shapeOf(corners),
  };
}

/** SVG attributes of every part, shared by the server render and the live figure. */
export function layout(corners: Corners, k: Construction): Record<string, Record<string, string>> {
  const n = (v: number) => v.toFixed(1);
  const out: Record<string, Record<string, string>> = {
    triangle: { points: corners.map((p) => `${n(p.x)},${n(p.y)}`).join(' ') },
    circum: { cx: n(k.O.x), cy: n(k.O.y), r: n(k.R) },
    nine: { cx: n(k.N.x), cy: n(k.N.y), r: n(k.R / 2) },
  };
  const span = distance(k.O, k.H);
  const u = span > 0.5 ? { x: (k.H.x - k.O.x) / span, y: (k.H.y - k.O.y) / span } : { x: 0, y: 0 };
  out['euler'] = { x1: n(k.O.x - u.x * 26), y1: n(k.O.y - u.y * 26), x2: n(k.H.x + u.x * 26), y2: n(k.H.y + u.y * 26) };
  corners.forEach((p, i) => {
    out[`altitude${i}`] = { d: `M${n(p.x)} ${n(p.y)}L${n(k.feet[i]!.x)} ${n(k.feet[i]!.y)}L${n(k.H.x)} ${n(k.H.y)}` };
    out[`mid${i}`] = { cx: n(k.midpoints[i]!.x), cy: n(k.midpoints[i]!.y) };
    out[`foot${i}`] = { cx: n(k.feet[i]!.x), cy: n(k.feet[i]!.y) };
    out[`half${i}`] = { cx: n(k.halves[i]!.x), cy: n(k.halves[i]!.y) };
    out[`corner${i}`] = { transform: `translate(${n(p.x)} ${n(p.y)})` };
  });
  for (const key of ['O', 'G', 'H'] as const) out[key] = { transform: `translate(${n(k[key].x)} ${n(k[key].y)})` };
  return out;
}
