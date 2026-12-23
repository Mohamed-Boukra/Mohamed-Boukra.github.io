type OrbitMode = 'math' | 'info' | 'ai';

interface OrbitDef {
  mode: OrbitMode;
  tilt: number; // radians
  rxFrac: number;
  ryFrac: number;
  cyFrac: number; // vertical center relative to stage (kept away from eyes/mouth band)
  baseSpeed: number;
  phase: number;
  symbols: string[];
}

const ORBITS: OrbitDef[] = [
  {
    mode: 'math',
    tilt: -0.26,
    rxFrac: 0.44,
    ryFrac: 0.13,
    cyFrac: 0.25, // upper crown / forehead halo
    baseSpeed: 0.35,
    phase: 0.2,
    symbols: ['∑', 'π', '△'],
  },
  {
    mode: 'info',
    tilt: 0.22,
    rxFrac: 0.46,
    ryFrac: 0.13,
    cyFrac: 0.78, // chin / neck ring
    baseSpeed: -0.32,
    phase: 1.7,
    symbols: ['{ }', '</>', '0 1'],
  },
  {
    mode: 'ai',
    tilt: -0.1,
    rxFrac: 0.48,
    ryFrac: 0.15,
    cyFrac: 0.84, // lower neck orbit
    baseSpeed: 0.28,
    phase: 3.4,
    symbols: ['•—•', '∘—•', '•'],
  },
];

const ASCII_CHARS = ' .:-=+*#%@';

export function initPortraitStage(): void {
  const stage = document.getElementById('portrait-stage');
  const img = document.getElementById('portrait-fallback') as HTMLImageElement | null;
  const backCanvas = document.getElementById('orbit-back') as HTMLCanvasElement | null;
  const frontCanvas = document.getElementById('orbit-front') as HTMLCanvasElement | null;
  const lensCanvas = document.getElementById('portrait-lens') as HTMLCanvasElement | null;
  if (!stage || !img || !backCanvas || !frontCanvas || !lensCanvas) return;

  const bctx = backCanvas.getContext('2d');
  const fctx = frontCanvas.getContext('2d');
  const lctx = lensCanvas.getContext('2d');
  if (!bctx || !fctx || !lctx) return;

  const reducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Offscreen pixel buffer sampled from the actual photo for 2D lens effects
  const sampleW = 120;
  const sampleH = 108;
  const sampleCanvas = document.createElement('canvas');
  sampleCanvas.width = sampleW;
  sampleCanvas.height = sampleH;
  const sctx = sampleCanvas.getContext('2d', { willReadFrequently: true });
  let photoPixels: Uint8ClampedArray | null = null;

  const extractPixels = () => {
    if (!sctx || !img.complete || img.naturalWidth === 0) return;
    sctx.clearRect(0, 0, sampleW, sampleH);
    sctx.drawImage(img, 0, 0, sampleW, sampleH);
    photoPixels = sctx.getImageData(0, 0, sampleW, sampleH).data;
  };
  if (img.complete) extractPixels();
  else img.addEventListener('load', extractPixels, { once: true });

  let w = 1;
  let h = 1;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  const resize = () => {
    const r = stage.getBoundingClientRect();
    w = Math.max(1, r.width);
    h = Math.max(1, r.height);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    for (const c of [backCanvas, frontCanvas, lensCanvas]) {
      c.width = Math.floor(w * dpr);
      c.height = Math.floor(h * dpr);
    }
    bctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    fctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    lctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  let activeLens: OrbitMode | null = null;
  let lensX = w * 0.5;
  let lensY = h * 0.48;
  let pointerInside = false;

  // Interactive words in hero intro
  const wordBtns = document.querySelectorAll<HTMLButtonElement>('[data-lens-mode]');
  wordBtns.forEach((btn) => {
    const mode = btn.getAttribute('data-lens-mode') as OrbitMode;
    const activate = () => {
      activeLens = mode;
      wordBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
    };
    const deactivate = () => {
      if (activeLens === mode) {
        activeLens = null;
        btn.classList.remove('is-active');
      }
    };
    btn.addEventListener('pointerenter', activate);
    btn.addEventListener('pointerleave', deactivate);
    btn.addEventListener('focus', activate);
    btn.addEventListener('blur', deactivate);
    btn.addEventListener('click', () => {
      activeLens = activeLens === mode ? null : mode;
      wordBtns.forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-lens-mode') === activeLens));
    });
  });

  // Subtle cursor tilt & lens tracking
  window.addEventListener(
    'pointermove',
    (e) => {
      const r = stage.getBoundingClientRect();
      if (!reducedMotion) {
        const nx = ((e.clientX - (r.left + r.width / 2)) / Math.max(window.innerWidth * 0.5, 1)) * 4;
        const ny = ((e.clientY - (r.top + r.height / 2)) / Math.max(window.innerHeight * 0.5, 1)) * 4;
        const rx = Math.max(-4.5, Math.min(4.5, -ny));
        const ry = Math.max(-4.5, Math.min(4.5, nx));
        stage.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      }
      if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) {
        pointerInside = true;
        lensX = e.clientX - r.left;
        lensY = e.clientY - r.top;
      } else {
        pointerInside = false;
      }
    },
    { passive: true }
  );

  let colorPrimary = '#4D45E2';
  let colorSpark = '#FF5A4E';
  let colorMuted = '#525A7A';
  let colorBg = '#EEF1F7';

  const syncColors = () => {
    const s = getComputedStyle(document.documentElement);
    colorPrimary = s.getPropertyValue('--primary').trim() || '#4D45E2';
    colorSpark = s.getPropertyValue('--spark').trim() || '#FF5A4E';
    colorMuted = s.getPropertyValue('--muted').trim() || '#525A7A';
    colorBg = s.getPropertyValue('--bg').trim() || '#EEF1F7';
  };
  syncColors();
  window.addEventListener('portfolio:theme-change', syncColors);

  const drawOrbitHalf = (
    ctx: CanvasRenderingContext2D,
    orbit: OrbitDef,
    t: number,
    isFront: boolean
  ) => {
    const cx = w * 0.5;
    const cy = h * orbit.cyFrac;
    const rx = w * orbit.rxFrac;
    const ry = h * orbit.ryFrac;
    const lit = activeLens === orbit.mode;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(orbit.tilt);

    ctx.strokeStyle = lit ? colorPrimary : colorMuted;
    ctx.lineWidth = lit ? 1.6 : 1;
    ctx.globalAlpha = lit ? (isFront ? 0.85 : 0.45) : isFront ? 0.34 : 0.16;

    ctx.beginPath();
    const startA = isFront ? 0 : Math.PI;
    const endA = isFront ? Math.PI : Math.PI * 2;
    ctx.ellipse(0, 0, rx, ry, 0, startA, endA);
    ctx.stroke();

    // Symbols along the orbit
    ctx.font = lit ? '600 13px "Instrument Sans Variable", sans-serif' : '500 12px "Instrument Sans Variable", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const speedMult = lit ? 2.4 : 1;

    orbit.symbols.forEach((sym, i) => {
      const a = (orbit.phase + t * orbit.baseSpeed * speedMult + (i * Math.PI * 2) / orbit.symbols.length) % (Math.PI * 2);
      const normA = a < 0 ? a + Math.PI * 2 : a;
      const inFrontHalf = normA >= 0 && normA <= Math.PI;
      if (inFrontHalf !== isFront) return;

      const sx = Math.cos(normA) * rx;
      const sy = Math.sin(normA) * ry;

      ctx.globalAlpha = lit ? 0.95 : isFront ? 0.72 : 0.32;
      ctx.fillStyle = lit ? colorSpark : colorPrimary;
      ctx.fillText(sym, sx, sy);
    });

    ctx.restore();
  };

  const drawLens = () => {
    lctx.clearRect(0, 0, w, h);
    if (!activeLens || !photoPixels) return;

    const lx = pointerInside ? lensX : w * 0.5;
    const ly = pointerInside ? lensY : h * 0.44;
    const rad = Math.min(w, h) * 0.22;

    // Compute object-fit: contain box of img inside stage
    const aspect = img.naturalWidth && img.naturalHeight ? img.naturalWidth / img.naturalHeight : 640 / 572;
    let drawW = w;
    let drawH = w / aspect;
    if (drawH > h) {
      drawH = h;
      drawW = h * aspect;
    }
    const offX = (w - drawW) / 2;
    const offY = h - drawH;

    lctx.save();
    lctx.beginPath();
    lctx.arc(lx, ly, rad, 0, Math.PI * 2);
    lctx.clip();

    lctx.fillStyle = colorBg;
    lctx.fillRect(lx - rad, ly - rad, rad * 2, rad * 2);

    const step = activeLens === 'math' ? 12 : activeLens === 'info' ? 8 : 6;
    const minX = Math.max(offX, lx - rad);
    const maxX = Math.min(offX + drawW, lx + rad);
    const minY = Math.max(offY, ly - rad);
    const maxY = Math.min(offY + drawH, ly + rad);

    const sampleAt = (px: number, py: number) => {
      const u = Math.max(0, Math.min(sampleW - 1, Math.floor(((px - offX) / drawW) * sampleW)));
      const v = Math.max(0, Math.min(sampleH - 1, Math.floor(((py - offY) / drawH) * sampleH)));
      const idx = (v * sampleW + u) * 4;
      return {
        r: photoPixels![idx] ?? 0,
        g: photoPixels![idx + 1] ?? 0,
        b: photoPixels![idx + 2] ?? 0,
        a: photoPixels![idx + 3] ?? 0,
      };
    };

    if (activeLens === 'math') {
      // 2D triangle mesh computed from the photo
      for (let y = minY; y < maxY; y += step) {
        for (let x = minX; x < maxX; x += step) {
          const c = sampleAt(x + step * 0.5, y + step * 0.5);
          if (c.a < 40) continue;
          lctx.fillStyle = `rgba(${c.r},${c.g},${c.b},0.85)`;
          lctx.strokeStyle = colorPrimary;
          lctx.lineWidth = 0.65;
          lctx.beginPath();
          lctx.moveTo(x, y);
          lctx.lineTo(x + step, y);
          lctx.lineTo(x, y + step);
          lctx.closePath();
          lctx.fill();
          lctx.stroke();

          lctx.beginPath();
          lctx.moveTo(x + step, y);
          lctx.lineTo(x + step, y + step);
          lctx.lineTo(x, y + step);
          lctx.closePath();
          lctx.fill();
          lctx.stroke();
        }
      }
    } else if (activeLens === 'info') {
      // Live ASCII characters computed from the photo
      lctx.font = 'bold 8px "JetBrains Mono Variable", monospace';
      lctx.textAlign = 'center';
      lctx.textBaseline = 'middle';
      for (let y = minY; y < maxY; y += step) {
        for (let x = minX; x < maxX; x += step) {
          const c = sampleAt(x, y);
          if (c.a < 40) continue;
          const lum = (0.299 * c.r + 0.587 * c.g + 0.114 * c.b) / 255;
          const ch = ASCII_CHARS[Math.min(ASCII_CHARS.length - 1, Math.floor((1 - lum) * (ASCII_CHARS.length - 1)))] ?? '.';
          lctx.fillStyle = `rgb(${c.r},${c.g},${c.b})`;
          lctx.fillText(ch, x, y);
        }
      }
    } else {
      // AI points sampled from the photo
      for (let y = minY; y < maxY; y += step) {
        for (let x = minX; x < maxX; x += step) {
          const c = sampleAt(x, y);
          if (c.a < 40) continue;
          lctx.fillStyle = `rgb(${c.r},${c.g},${c.b})`;
          lctx.beginPath();
          lctx.arc(x, y, 2.2, 0, Math.PI * 2);
          lctx.fill();
        }
      }
    }

    lctx.restore();

    // Lens rim
    lctx.save();
    lctx.strokeStyle = colorPrimary;
    lctx.lineWidth = 1.5;
    lctx.beginPath();
    lctx.arc(lx, ly, rad, 0, Math.PI * 2);
    lctx.stroke();
    lctx.restore();
  };

  let t = 0;
  let rafId = 0;

  const render = () => {
    bctx.clearRect(0, 0, w, h);
    fctx.clearRect(0, 0, w, h);
    for (const o of ORBITS) {
      drawOrbitHalf(bctx, o, t, false);
      drawOrbitHalf(fctx, o, t, true);
    }
    drawLens();
  };

  if (reducedMotion) {
    render();
    return;
  }

  let last = performance.now();
  const loop = (now: number) => {
    if (document.visibilityState === 'hidden') {
      rafId = 0;
      return;
    }
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    t += dt;
    render();
    rafId = requestAnimationFrame(loop);
  };

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && !rafId) {
      last = performance.now();
      rafId = requestAnimationFrame(loop);
    }
  });

  rafId = requestAnimationFrame(loop);
}
