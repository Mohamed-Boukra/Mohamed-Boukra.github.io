import { describe, it, expect } from 'vitest';
import { computeTriangleGeometry, dist } from '../triangle';

describe('Euclidean triangle geometry', () => {
  it('computes nine-point radius equal to R / 2 for random non-degenerate triangles', () => {
    // Deterministic pseudo-random generator
    let seed = 42;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return (seed / 4294967296) * 300;
    };

    for (let i = 0; i < 50; i++) {
      const A = { x: rand(), y: rand() };
      const B = { x: rand(), y: rand() };
      const C = { x: rand(), y: rand() };
      const geo = computeTriangleGeometry(A, B, C);
      if (!geo) continue;

      expect(Math.abs(geo.r9 - geo.R / 2)).toBeLessThan(1e-9);
      // Nine-point circle passes through all three side midpoints
      expect(Math.abs(dist(geo.N, geo.Ma) - geo.r9)).toBeLessThan(1e-7);
      expect(Math.abs(dist(geo.N, geo.Mb) - geo.r9)).toBeLessThan(1e-7);
      expect(Math.abs(dist(geo.N, geo.Mc) - geo.r9)).toBeLessThan(1e-7);
    }
  });

  it('returns null for collinear points', () => {
    const geo = computeTriangleGeometry({ x: 0, y: 0 }, { x: 10, y: 10 }, { x: 20, y: 20 });
    expect(geo).toBeNull();
  });
});
