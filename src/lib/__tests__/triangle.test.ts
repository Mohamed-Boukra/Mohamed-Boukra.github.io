import { describe, expect, it } from 'vitest';
import { construct, distance, START, type Corners } from '../triangle';

let seed = 7;
const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const randomCorners = () => Array.from({ length: 3 }, () => ({ x: random() * 480, y: random() * 440 })) as Corners;

describe('nine-point circle', () => {
  it('passes through all nine points, with half the circumradius, for any triangle', () => {
    let checked = 0;
    for (let i = 0; i < 300; i++) {
      const k = construct(randomCorners());
      if (!k) continue;
      checked++;
      for (const p of [...k.midpoints, ...k.feet, ...k.halves]) {
        expect(Math.abs(distance(p, k.N) - k.R / 2) / k.R).toBeLessThan(1e-6);
      }
    }
    expect(checked).toBeGreaterThan(100);
  });

  it('names the special triangles and refuses flat ones', () => {
    const height = (300 * Math.sqrt(3)) / 2;
    expect(construct([{ x: 200, y: 350 - height }, { x: 50, y: 350 }, { x: 350, y: 350 }])?.shape).toBe('equilateral');
    expect(construct([{ x: 50, y: 50 }, { x: 50, y: 350 }, { x: 300, y: 350 }])?.shape).toBe('right');
    expect(construct([{ x: 60, y: 200 }, { x: 200, y: 300 }, { x: 440, y: 330 }])?.shape).toBe('obtuse');
    expect(construct([{ x: 10, y: 10 }, { x: 100, y: 101 }, { x: 200, y: 200 }])).toBeNull();
    expect(construct(START)?.shape).toBe('plain');
  });
});
