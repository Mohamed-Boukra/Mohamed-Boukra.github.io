import { describe, expect, it } from 'vitest';
import { keepInside, place, PLACES, REACH, START, weightsAt } from '../fieldMap';

describe('field map', () => {
  it('keeps the head inside the triangle', () => {
    for (const p of [{ x: -50, y: 0 }, { x: 600, y: 300 }, { x: 240, y: 900 }, { x: 240, y: 200 }]) {
      for (const w of weightsAt(keepInside(p))) expect(w).toBeGreaterThan(-1e-9);
    }
  });

  it('starts away from everything and leaves room between places', () => {
    const points = PLACES.map((p) => place(p.at));
    const start = place(START);
    points.forEach((p, i) => {
      expect(Math.hypot(p.x - start.x, p.y - start.y), PLACES[i]!.key).toBeGreaterThan(REACH);
      points.slice(i + 1).forEach((q) => expect(Math.hypot(p.x - q.x, p.y - q.y), PLACES[i]!.key).toBeGreaterThan(48));
    });
  });
});
