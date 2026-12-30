/**
 * The map in About: three corners for the three fields, and the work placed between them.
 * Places are rough on purpose (which fields a thing touches), so no numbers are ever shown.
 */
export interface Point {
  x: number;
  y: number;
}
export type Weights = [math: number, info: number, ai: number];

export const MAP = { width: 480, height: 430 };
export const CORNERS: [Point, Point, Point] = [
  { x: 240, y: 44 },
  { x: 36, y: 376 },
  { x: 444, y: 376 },
];
/** Where the head waits: near the middle, away from everything. */
export const START: Weights = [0.4, 0.31, 0.29];
/** How close the head has to be for something to open. */
export const REACH = 44;

export const PLACES: Array<{ key: string; at: Weights; href: string; score?: string }> = [
  { key: 'igo-2023', at: [0.76, 0.1, 0.14], href: '#comp-igo-2023' },
  { key: 'amo-coach', at: [0.63, 0.24, 0.13], href: '#journey', score: 'amo-coach' },
  { key: 'almo-2025', at: [0.5, 0.1, 0.4], href: '#comp-almo-2025' },
  { key: 'naoi-2025', at: [0.37, 0.5, 0.13], href: '#comp-naoi-2025' },
  { key: 'aoi-coach', at: [0.2, 0.68, 0.12], href: '#journey', score: 'aoi-coach' },
  { key: 'exam-scheduler', at: [0.25, 0.41, 0.34], href: '#project-exam-scheduler' },
  { key: 'a2sv', at: [0.08, 0.65, 0.27], href: '#journey', score: 'a2sv' },
  { key: 'notibac', at: [0.09, 0.47, 0.44], href: '#project-notibac' },
  { key: 'bea-kyc', at: [0.1, 0.26, 0.64], href: '#project-bea-kyc' },
  { key: 'ensia', at: [0.27, 0.1, 0.63], href: '#education' },
];

export function place([m, i, a]: Weights): Point {
  const sum = m + i + a;
  const mix = (axis: 'x' | 'y') => (CORNERS[0][axis] * m + CORNERS[1][axis] * i + CORNERS[2][axis] * a) / sum;
  return { x: mix('x'), y: mix('y') };
}

/** Share of each corner at a point; negative outside the triangle. */
export function weightsAt(p: Point): Weights {
  const [a, b, c] = CORNERS;
  const area = (b.y - c.y) * (a.x - c.x) + (c.x - b.x) * (a.y - c.y);
  const m = ((b.y - c.y) * (p.x - c.x) + (c.x - b.x) * (p.y - c.y)) / area;
  const i = ((c.y - a.y) * (p.x - c.x) + (a.x - c.x) * (p.y - c.y)) / area;
  return [m, i, 1 - m - i];
}

/** The point itself, or the nearest one inside the triangle. */
export function keepInside(p: Point): Point {
  if (weightsAt(p).every((w) => w >= 0)) return p;
  const onEdge = CORNERS.map((a, k) => {
    const b = CORNERS[(k + 1) % 3]!;
    const [dx, dy] = [b.x - a.x, b.y - a.y];
    const t = Math.min(1, Math.max(0, ((p.x - a.x) * dx + (p.y - a.y) * dy) / (dx * dx + dy * dy)));
    return { x: a.x + t * dx, y: a.y + t * dy };
  });
  return onEdge.reduce((best, q) => (Math.hypot(q.x - p.x, q.y - p.y) < Math.hypot(best.x - p.x, best.y - p.y) ? q : best));
}
