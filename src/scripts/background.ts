interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  seed: number;
  accent: boolean;
}

const MB_INK_PATH =
  'M171.0 512.0L171.0 270.0L215.2 270.0L259.5 270.0L298.5 333.7C382.6 471.0 385.7 476.0 386.8 474.7C387.6 473.7 497.3 294.6 508.4 276.2L512.2 269.9L585.4 270.3C655.4 270.7 658.9 270.8 668.4 272.8C728.1 285.6 768.5 327.1 777.6 384.7C779.6 397.5 779.1 419.3 776.6 430.8C770.1 460.7 753.1 486.7 729.2 503.5C725.3 506.2 722.1 508.8 722.0 509.1C722.0 509.4 723.5 510.3 725.3 511.2C731.1 514.0 744.7 524.8 751.5 532.2C778.4 561.3 789.2 601.8 780.9 643.2C770.4 695.7 730.2 736.7 676.5 749.5C660.2 753.5 648.3 754.0 578.2 754.0L512.0 754.0L512.0 632.1L512.0 510.1L530.3 480.8C540.3 464.7 558.9 434.8 571.5 414.4L594.5 377.3L595.0 424.4L595.5 471.5L621.0 471.4C649.0 471.4 653.7 470.7 665.0 465.0C704.8 444.9 706.5 383.2 667.9 361.7C654.9 354.4 651.3 354.0 602.0 354.0L558.2 354.0L554.0 360.8C551.6 364.5 536.2 389.3 519.7 416.0C458.1 515.4 440.7 543.6 414.0 586.8C398.9 611.1 386.3 631.0 385.9 631.0C385.6 631.0 372.0 609.5 355.8 583.2C301.6 495.6 258.7 426.5 256.4 423.0L254.0 419.5L253.8 586.5L253.5 753.5L212.2 753.8L171.0 754.0L171.0 512.0ZM656.9 668.5C676.7 663.8 693.2 647.4 698.4 627.4C700.4 619.5 700.5 603.3 698.5 595.5C693.1 574.4 676.0 558.0 654.5 553.5C649.4 552.4 640.4 552.0 621.2 552.0L595.0 552.0L595.0 611.0L595.0 670.0L622.8 670.0C643.9 670.0 652.0 669.6 656.9 668.5Z';

const MB_BLUE_PATH =
  'M728.5 750.2C746.5 740.3 765.4 723.2 778.3 705.2C789.3 689.9 799.0 667.5 803.5 647.0C806.0 635.7 806.6 606.9 804.7 594.4C802.4 580.2 798.7 568.1 792.6 555.4C785.3 540.2 778.4 530.4 766.7 518.3L756.7 508.1L764.3 500.0C772.0 491.8 782.1 477.7 786.6 468.9C810.6 421.4 805.3 360.6 773.3 315.8C762.6 300.8 742.7 282.6 728.0 274.3C725.2 272.8 723.0 271.2 723.0 270.9C723.0 269.9 737.1 272.0 747.6 274.5C791.0 284.9 827.8 316.5 844.0 357.4C845.7 361.8 848.3 370.1 849.8 375.9C852.3 385.7 852.5 388.1 852.5 406.5C852.5 425.2 852.3 427.2 849.6 437.5C842.5 465.3 828.5 488.3 808.1 505.8L801.3 511.7L811.1 520.9C823.6 532.5 832.6 544.5 839.5 558.5C849.2 578.4 853.0 595.0 853.0 617.6C853.0 639.1 848.8 657.5 839.7 675.9C822.7 709.9 793.1 735.4 756.8 746.9C746.8 750.1 732.2 753.0 726.6 753.0C723.6 753.0 723.6 752.9 728.5 750.2Z';

interface GlyphPoint {
  nx: number;
  ny: number;
  blue: boolean;
}

/** Points inside a symbol, as fractions of its height, centred on 0. In random order, so any share of them covers it. */
function sampleGlyph(glyph: string, wanted: number): GlyphPoint[] {
  const size = 200;
  const off = document.createElement('canvas');
  off.width = size * 3;
  off.height = size;
  const c = off.getContext('2d', { willReadFrequently: true });
  if (!c) return [];
  if (glyph === 'logo') {
    const k = size / 500;
    c.setTransform(k, 0, 0, k, size * 1.5 - 512 * k, size / 2 - 512 * k);
    c.fillStyle = '#000000';
    c.fill(new Path2D(MB_INK_PATH), 'evenodd');
    c.fillStyle = '#0000ff';
    c.fill(new Path2D(MB_BLUE_PATH), 'evenodd');
    c.resetTransform();
  } else {
    let px = 190;
    c.textAlign = 'center';
    c.textBaseline = 'alphabetic';
    c.font = `700 ${px}px "Bricolage Grotesque Variable", system-ui, sans-serif`;
    const box = c.measureText(glyph);
    const tall = box.actualBoundingBoxAscent + box.actualBoundingBoxDescent;
    px *= Math.min((size * 0.96) / tall, (size * 2.9) / box.width, 1.6);
    c.font = `700 ${px}px "Bricolage Grotesque Variable", system-ui, sans-serif`;
    const fit = c.measureText(glyph);
    c.fillText(glyph, size * 1.5, size / 2 + (fit.actualBoundingBoxAscent - fit.actualBoundingBoxDescent) / 2);
  }
  const { data } = c.getImageData(0, 0, size * 3, size);
  let filled = 0;
  for (let i = 3; i < data.length; i += 4) if (data[i]! > 128) filled++;
  // One evenly spaced point per dot, every other row shifted
  const step = Math.sqrt(filled / wanted) * 0.97;
  const points: GlyphPoint[] = [];
  for (let row = 0; row * step < size; row++) {
    for (let col = 0; (col + 0.5) * step < size * 3; col++) {
      const x = Math.min(size * 3 - 1, (col + (row % 2) / 2) * step);
      const y = row * step;
      const i = (Math.floor(y) * size * 3 + Math.floor(x)) * 4;
      if (data[i + 3]! > 128) points.push({ nx: (x - size * 1.5) / size, ny: y / size - 0.5, blue: data[i + 2]! > 128 });
    }
  }
  for (let i = points.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [points[i], points[j]] = [points[j]!, points[i]!];
  }
  return points;
}

export function initBackgroundCanvas(): void {
  const canvas = document.getElementById('bg-canvas') as HTMLCanvasElement | null;
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let width = window.innerWidth;
  let height = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  const count = width < 768 ? 420 : 1200;
  const particles: Particle[] = [];
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      seed: (i / count) * Math.PI * 2,
      accent: i % 4 === 0,
    });
  }

  let mouseX = -9999;
  let mouseY = -9999;
  let rafId = 0;
  let time = 0;

  let colorPrimary = '#4D45E2';
  let colorMuted = '#525A7A';
  let colorInk = '#141833';

  const syncColors = () => {
    const styles = getComputedStyle(document.documentElement);
    colorPrimary = styles.getPropertyValue('--primary').trim() || '#4D45E2';
    colorMuted = styles.getPropertyValue('--muted').trim() || '#525A7A';
    colorInk = styles.getPropertyValue('--ink').trim() || '#141833';
  };
  syncColors();
  window.addEventListener('portfolio:theme-change', syncColors);

  const resize = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return; // a tap would leave a hole in the dots
      mouseX = e.clientX;
      mouseY = e.clientY;
    },
    { passive: true }
  );
  window.addEventListener('pointerleave', () => {
    mouseX = -9999;
    mouseY = -9999;
  });

  // Each section opens with an empty box; while it is on screen, most dots gather there into its symbol
  const holders = Array.from(document.querySelectorAll<HTMLElement>('[data-glyph]'));
  const samples = new Map<string, GlyphPoint[]>();
  const glyphCount = Math.round(count * 0.62);
  let gathered: { points: GlyphPoint[]; cx: number; cy: number; scale: number; logo: boolean } | null = null;
  const findGlyph = () => {
    gathered = null;
    let best = 0;
    for (const el of holders) {
      const r = el.getBoundingClientRect();
      const visible = Math.min(r.bottom, height) - Math.max(r.top, 0);
      if (r.height < 20 || visible / r.height < 0.35 || visible <= best) continue;
      best = visible;
      const glyph = el.dataset.glyph!;
      if (!samples.has(glyph)) samples.set(glyph, sampleGlyph(glyph, glyphCount));
      const points = samples.get(glyph)!;
      const widest = points.reduce((m, p) => Math.max(m, Math.abs(p.nx) * 2), 0.1);
      gathered = { logo: glyph === 'logo', points, cx: r.left + r.width / 2, cy: r.top + r.height / 2, scale: Math.min(r.height, r.width / widest) };
    }
  };
  // The symbols are drawn in the display font, so wait for it
  void document.fonts?.ready.then(() => {
    samples.clear();
    findGlyph();
  });

  // Boxes of everything readable, in page coordinates, so dots never sit behind text.
  // Measured only when the layout changes; scrolling just shifts them.
  interface Box {
    left: number;
    top: number;
    right: number;
    bottom: number;
  }
  let pageBoxes: Box[] = [];
  let boxes: Box[] = [];
  const filterBoxes = () => {
    const y = window.scrollY;
    boxes = pageBoxes
      .filter((b) => b.bottom > y && b.top < y + height)
      .map((b) => ({ left: b.left, right: b.right, top: b.top - y, bottom: b.bottom - y }));
  };
  const measureBoxes = () => {
    const y = window.scrollY;
    pageBoxes = Array.from(
      document.querySelectorAll<HTMLElement>('main :is(h1, h2, h3, h4, p, li, dt, dd, button, summary, a, .score, .flashcard, .skill-sky)')
    )
      .map((el) => el.getBoundingClientRect())
      .filter((r) => r.width > 0 && r.height > 0)
      .map((r) => ({ left: r.left - 14, right: r.right + 14, top: r.top + y - 8, bottom: r.bottom + y + 8 }));
    filterBoxes();
  };
  measureBoxes();
  if ('ResizeObserver' in window) new ResizeObserver(measureBoxes).observe(document.body);
  window.addEventListener('scroll', filterBoxes, { passive: true });

  const isBehindText = (x: number, y: number): boolean =>
    boxes.some((b) => x >= b.left && x <= b.right && y >= b.top && y <= b.bottom);

  const drawFrame = (animate: boolean) => {
    ctx.clearRect(0, 0, width, height);
    if (animate) time += 0.016;
    findGlyph();

    for (let i = 0; i < count; i++) {
      const p = particles[i]!;
      const spot = gathered && i < glyphCount && gathered.points.length ? gathered.points[i % gathered.points.length]! : null;

      if (spot && gathered) {
        const tx = gathered.cx + spot.nx * gathered.scale;
        const ty = gathered.cy + spot.ny * gathered.scale;
        if (animate) {
          const pull = 0.012 + (i % 7) * 0.004; // uneven, so the symbol assembles instead of sliding in
          p.vx = (p.vx + (tx - p.x) * pull) * 0.84;
          p.vy = (p.vy + (ty - p.y) * pull) * 0.84;
        } else {
          p.x = tx;
          p.y = ty;
        }
      } else if (animate) {
        const angle =
          Math.sin(p.x * 0.0028 + time * 0.4) * Math.PI + Math.cos(p.y * 0.0028 - time * 0.3) * 1.25;
        p.vx = (p.vx + Math.cos(angle) * 0.04) * 0.95;
        p.vy = (p.vy + Math.sin(angle) * 0.04) * 0.95;
      }

      if (animate) {
        const dx = p.x - mouseX;
        const dy = p.y - mouseY;
        const dist = Math.hypot(dx, dy);
        const radius = spot ? 90 : 165;
        if (dist > 1 && dist < radius) {
          const force = ((radius - dist) / radius) * (spot ? 2.6 : 1.45);
          p.vx += (dx / dist) * force;
          p.vy += (dy / dist) * force;
        }
        p.x += p.vx;
        p.y += p.vy;
        if (!spot) {
          p.x = (p.x + width) % width;
          p.y = (p.y + height) % height;
        }
      }

      if (isBehindText(p.x, p.y)) continue;
      ctx.globalAlpha = spot ? 0.9 : p.accent ? 0.36 : 0.24;
      ctx.fillStyle = spot ? (gathered!.logo && !spot.blue ? colorInk : colorPrimary) : p.accent ? colorPrimary : colorMuted;
      ctx.beginPath();
      ctx.arc(p.x, p.y, spot ? 1.9 : p.accent ? 2.1 : 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  };

  if (reducedMotion) {
    // Nothing moves by itself; symbols are simply there when their section is
    const still = () => drawFrame(false);
    still();
    window.addEventListener('scroll', still, { passive: true });
    window.addEventListener('resize', still, { passive: true });
    window.addEventListener('portfolio:theme-change', still);
    window.addEventListener('portfolio:glyph', still);
    void document.fonts?.ready.then(still);
    return;
  }

  const loop = () => {
    if (document.visibilityState === 'hidden') {
      rafId = 0;
      return;
    }
    drawFrame(true);
    rafId = requestAnimationFrame(loop);
  };

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && !rafId) {
      rafId = requestAnimationFrame(loop);
    }
  });

  rafId = requestAnimationFrame(loop);
}
