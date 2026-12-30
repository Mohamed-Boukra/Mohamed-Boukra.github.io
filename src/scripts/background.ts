type BgMode = 'flow' | 'lattice' | 'path' | 'network' | 'logo' | 'none';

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

function sampleMbLogoPoints(): Array<{ nx: number; ny: number; blue: boolean }> {
  const size = 140;
  const off = document.createElement('canvas');
  off.width = size;
  off.height = size;
  const octx = off.getContext('2d');
  if (!octx || typeof Path2D === 'undefined') return [];

  const scale = size / 700;
  const tx = -162 * scale;
  const ty = -162 * scale;

  octx.save();
  octx.translate(tx, ty);
  octx.scale(scale, scale);
  octx.fillStyle = '#000000';
  octx.fill(new Path2D(MB_INK_PATH), 'evenodd');
  octx.fillStyle = '#0000ff';
  octx.fill(new Path2D(MB_BLUE_PATH), 'evenodd');
  octx.restore();

  const img = octx.getImageData(0, 0, size, size).data;
  const pts: Array<{ nx: number; ny: number; blue: boolean }> = [];
  for (let y = 0; y < size; y += 2) {
    for (let x = 0; x < size; x += 2) {
      const idx = (y * size + x) * 4;
      const a = img[idx + 3] ?? 0;
      if (a > 128) {
        const b = img[idx + 2] ?? 0;
        pts.push({
          nx: x / size - 0.5,
          ny: y / size - 0.5,
          blue: b > 128,
        });
      }
    }
  }
  return pts;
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

  const logoPoints = sampleMbLogoPoints();
  let mode: BgMode = 'flow';
  let mouseX = -9999;
  let mouseY = -9999;
  let rafId = 0;
  let time = 0;

  let colorPrimary = '#4D45E2';
  let colorMuted = '#525A7A';
  let colorSpark = '#FF5A4E';

  const syncColors = () => {
    const styles = getComputedStyle(document.documentElement);
    colorPrimary = styles.getPropertyValue('--primary').trim() || '#4D45E2';
    colorMuted = styles.getPropertyValue('--muted').trim() || '#525A7A';
    colorSpark = styles.getPropertyValue('--spark').trim() || '#FF5A4E';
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
      mouseX = e.clientX;
      mouseY = e.clientY;
    },
    { passive: true }
  );
  window.addEventListener('pointerleave', () => {
    mouseX = -9999;
    mouseY = -9999;
  });

  // The section across the middle of the viewport sets the mode
  const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-bg-mode]'));
  const updateMode = () => {
    const mid = window.innerHeight / 2;
    const active = sections.find((s) => {
      const r = s.getBoundingClientRect();
      return r.top <= mid && r.bottom > mid;
    });
    mode = (active?.dataset.bgMode as BgMode | undefined) ?? mode;
  };
  updateMode();
  window.addEventListener('scroll', updateMode, { passive: true });

  const getTarget = (p: Particle, idx: number): { tx: number; ty: number; blue?: boolean } | null => {
    const emptyX = width < 900 ? width * 0.5 : width * 0.72;

    if (mode === 'lattice') {
      const cols = Math.max(10, Math.round(Math.sqrt((count * width) / Math.max(height, 1))));
      const rows = Math.ceil(count / cols);
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      return {
        tx: ((col + 0.5) / cols) * width,
        ty: ((row + 0.5) / rows) * height,
      };
    }

    if (mode === 'path') {
      const t = idx / count;
      const tx = width * (0.12 + 0.76 * t);
      const ty = height * (0.5 + 0.28 * Math.sin(t * Math.PI * 3 + time * 0.35));
      return { tx, ty };
    }

    if (mode === 'network') {
      const cluster = idx % 8;
      const cx = (width < 900 ? width * 0.5 : width * 0.68) + Math.cos(cluster * 1.1) * (width * 0.2);
      const cy = height * 0.5 + Math.sin(cluster * 1.5) * (height * 0.26);
      const angle = p.seed * 6 + time * 0.25;
      const rad = 32 + (idx % 6) * 18;
      return {
        tx: cx + Math.cos(angle) * rad,
        ty: cy + Math.sin(angle) * rad,
      };
    }

    if (mode === 'logo' && logoPoints.length > 0) {
      const sample = logoPoints[idx % logoPoints.length]!;
      const scale = Math.min(width, height) * 0.66;
      return {
        tx: emptyX + sample.nx * scale,
        ty: height * 0.5 + sample.ny * scale,
        blue: sample.blue,
      };
    }

    return null;
  };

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
      document.querySelectorAll<HTMLElement>('main :is(h1, h2, h3, h4, p, li, dt, dd, button, summary, a, .score, .triangle, .flashcard)')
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
    if (mode === 'none') return;
    if (animate) time += 0.016;

    for (let i = 0; i < count; i++) {
      const p = particles[i]!;
      let isBlueLogo = false;

      if (animate) {
        const target = getTarget(p, i);
        if (target) {
          p.vx += (target.tx - p.x) * 0.014;
          p.vy += (target.ty - p.y) * 0.014;
          p.vx *= 0.85;
          p.vy *= 0.85;
          isBlueLogo = Boolean(target.blue);
        } else {
          // Smooth flow field
          const angle =
            Math.sin(p.x * 0.0028 + time * 0.4) * Math.PI +
            Math.cos(p.y * 0.0028 - time * 0.3) * 1.25;
          p.vx += Math.cos(angle) * 0.04;
          p.vy += Math.sin(angle) * 0.04;
          p.vx *= 0.95;
          p.vy *= 0.95;
        }

        // Clearer, still gentle cursor deformation
        const dx = p.x - mouseX;
        const dy = p.y - mouseY;
        const distSq = dx * dx + dy * dy;
        const radius = 165;
        if (distSq > 1 && distSq < radius * radius) {
          const dist = Math.sqrt(distSq);
          const force = (radius - dist) / radius;
          p.vx += (dx / dist) * force * 1.45;
          p.vy += (dy / dist) * force * 1.45;
        }

        p.x += p.vx;
        p.y += p.vy;

        if (!target) {
          if (p.x < 0) p.x += width;
          if (p.x > width) p.x -= width;
          if (p.y < 0) p.y += height;
          if (p.y > height) p.y -= height;
        }
      }

      // Fade particles to near zero behind text blocks
      const behindText = isBehindText(p.x, p.y);
      const baseAlpha = mode === 'logo' ? 0.11 : p.accent ? 0.36 : 0.24;
      if (behindText) continue;
      ctx.globalAlpha = baseAlpha;
      ctx.fillStyle = isBlueLogo || p.accent ? colorPrimary : colorMuted;
      if (p.accent && mode === 'path' && i % 14 === 0) {
        ctx.fillStyle = colorSpark;
        ctx.globalAlpha = 0.45;
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.accent ? 2.1 : 1.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Connecting lines in network and path modes (skip lines over text blocks)
    if (mode === 'network' || mode === 'path') {
      ctx.strokeStyle = colorPrimary;
      ctx.lineWidth = 0.85;
      ctx.globalAlpha = mode === 'network' ? 0.22 : 0.14;
      const step = Math.max(1, Math.floor(count / 180));
      ctx.beginPath();
      for (let i = 0; i < count - step; i += step) {
        const a = particles[i]!;
        const b = particles[i + step]!;
        if (isBehindText(a.x, a.y) || isBehindText(b.x, b.y)) continue;
        const d = (a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y);
        if (d < 9000) {
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
        }
      }
      ctx.stroke();
    }

    ctx.globalAlpha = 1;
  };

  if (reducedMotion) {
    drawFrame(false);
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
