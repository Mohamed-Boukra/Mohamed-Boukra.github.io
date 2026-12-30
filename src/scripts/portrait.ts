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
  const sampleW = 240;
  const sampleH = 214;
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

  const drawings = new Map<OrbitMode, HTMLCanvasElement>();
  let w = 1;
  let h = 1;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  const resize = () => {
    drawings.clear();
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
  let touched = false;

  // Interactive words in hero intro
  const wordBtns = document.querySelectorAll<HTMLButtonElement>('[data-lens-mode]');
  wordBtns.forEach((btn) => {
    const mode = btn.getAttribute('data-lens-mode') as OrbitMode;
    const activate = () => {
      touched = true;
      activeLens = mode;
      wordBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
    };
    const deactivate = () => {
      if (activeLens === mode) {
        activeLens = null;
        btn.classList.remove('is-active');
      }
    };
    // Mouse: while hovering. Keyboard: while focused. Touch: each tap switches it on or off.
    btn.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && activate());
    btn.addEventListener('pointerleave', (e) => e.pointerType === 'mouse' && deactivate());
    btn.addEventListener('focus', () => btn.matches(':focus-visible') && activate());
    btn.addEventListener('blur', deactivate);
    btn.addEventListener('click', (e) => {
      touched = true;
      if ((e as PointerEvent).pointerType === 'mouse') return activate();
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
    },
    { passive: true }
  );

  let colorPrimary = '#4D45E2';
  let colorSpark = '#FF5A4E';
  let colorMuted = '#525A7A';

  const syncColors = () => {
    const s = getComputedStyle(document.documentElement);
    colorPrimary = s.getPropertyValue('--primary').trim() || '#4D45E2';
    colorSpark = s.getPropertyValue('--spark').trim() || '#FF5A4E';
    colorMuted = s.getPropertyValue('--muted').trim() || '#525A7A';
    drawings.clear();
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

  // The whole portrait redrawn in the material of each field, painted once per size and theme
  const drawingOf = (mode: OrbitMode): HTMLCanvasElement | null => {
    const ready = drawings.get(mode);
    if (ready) return ready;
    if (!photoPixels) return null;
    const canvas = document.createElement('canvas');
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    const c = canvas.getContext('2d');
    if (!c) return null;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);

    // object-fit: contain, aligned to the bottom, as in the stylesheet
    const aspect = img.naturalWidth && img.naturalHeight ? img.naturalWidth / img.naturalHeight : 640 / 572;
    const drawW = Math.min(w, h * aspect);
    const drawH = drawW / aspect;
    const offX = (w - drawW) / 2;
    const offY = h - drawH;
    const dark = document.documentElement.dataset.theme === 'dark';
    const sample = (x: number, y: number) => {
      const u = Math.floor(((x - offX) / drawW) * sampleW);
      const v = Math.floor(((y - offY) / drawH) * sampleH);
      if (u < 0 || v < 0 || u >= sampleW || v >= sampleH) return null;
      const i = (v * sampleW + u) * 4;
      const [r, g, b, alpha] = [photoPixels![i]!, photoPixels![i + 1]!, photoPixels![i + 2]!, photoPixels![i + 3]!];
      return alpha < 60 ? null : { r, g, b, light: (0.299 * r + 0.587 * g + 0.114 * b) / 255 };
    };

    if (mode === 'math') {
      // Facets on a triangular grid
      const side = w / 26;
      const rowH = (side * Math.sqrt(3)) / 2;
      for (let row = 0; row * rowH < h; row++) {
        for (let col = -1; col * (side / 2) < w; col++) {
          const up = (row + col) % 2 === 0;
          const x = col * (side / 2);
          const y = row * rowH;
          const p = sample(x + side / 2, y + rowH * (up ? 0.66 : 0.33));
          if (!p) continue;
          c.beginPath();
          c.moveTo(x, up ? y + rowH : y);
          c.lineTo(x + side, up ? y + rowH : y);
          c.lineTo(x + side / 2, up ? y : y + rowH);
          c.closePath();
          c.fillStyle = `rgb(${p.r},${p.g},${p.b})`;
          c.strokeStyle = colorPrimary;
          c.lineWidth = 0.5;
          c.fill();
          c.stroke();
        }
      }
    } else if (mode === 'info') {
      // Characters: dense where there is contrast with the page
      const cell = w / 78;
      c.font = `700 ${(cell * 1.7).toFixed(1)}px "Ubuntu Mono", ui-monospace, monospace`;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      for (let y = 0; y < h; y += cell * 1.5) {
        for (let x = 0; x < w; x += cell) {
          const p = sample(x, y);
          if (!p) continue;
          const contrast = Math.max(0, Math.min(1, (p.light - 0.08) * 1.35));
          const ink = dark ? 0.35 + contrast * 0.65 : 1 - contrast * 0.7;
          const tone = (v: number) => Math.min(255, Math.round(dark ? v * 1.1 + 55 : v * 0.62));
          c.fillStyle = `rgb(${tone(p.r)},${tone(p.g)},${tone(p.b)})`;
          c.fillText(ASCII_CHARS[Math.max(1, Math.round(ink * (ASCII_CHARS.length - 1)))]!, x, y);
        }
      }
    } else {
      // A network: loosely placed nodes joined to their neighbours
      const gap = w / 34;
      const wobble = (n: number) => (Math.abs(Math.sin(n * 12.9898) * 43758.5453) % 1) - 0.5;
      const nodes = new Map<string, { x: number; y: number; p: NonNullable<ReturnType<typeof sample>> }>();
      for (let row = 0; row * gap < h; row++) {
        for (let col = 0; col * gap < w; col++) {
          const x = (col + 0.5 + wobble(row * 71 + col) * 0.8) * gap;
          const y = (row + 0.5 + wobble(row * 31 + col * 17) * 0.8) * gap;
          const p = sample(x, y);
          if (p) nodes.set(`${col},${row}`, { x, y, p });
        }
      }
      c.strokeStyle = colorPrimary;
      c.lineWidth = 0.8;
      c.globalAlpha = 0.5;
      c.beginPath();
      nodes.forEach((node, key) => {
        const [col = 0, row = 0] = key.split(',').map(Number);
        for (const next of [`${col + 1},${row}`, `${col},${row + 1}`, `${col + 1},${row + 1}`]) {
          const other = nodes.get(next);
          if (!other) continue;
          c.moveTo(node.x, node.y);
          c.lineTo(other.x, other.y);
        }
      });
      c.stroke();
      c.globalAlpha = 1;
      nodes.forEach(({ x, y, p }) => {
        c.fillStyle = `rgb(${p.r},${p.g},${p.b})`;
        c.beginPath();
        c.arc(x, y, gap * (dark ? 0.24 + p.light * 0.22 : 0.46 - p.light * 0.2), 0, Math.PI * 2);
        c.fill();
      });
    }
    drawings.set(mode, canvas);
    return canvas;
  };

  // A line sweeps across: drawing on its left, photo on its right
  let shown: OrbitMode | null = null;
  let sweep = 0;
  const drawLens = (dt: number) => {
    lctx.clearRect(0, 0, w, h);
    const covering = activeLens !== null && (shown === activeLens || shown === null);
    if (covering) shown = activeLens;
    sweep = Math.max(0, Math.min(1, sweep + (covering ? dt : -dt) * 2.2));
    if (sweep === 0) shown = null;
    const drawing = shown && drawingOf(shown);
    if (!drawing) {
      img.style.clipPath = '';
      return;
    }
    const eased = sweep * sweep * (3 - 2 * sweep);
    const x = eased * w;
    img.style.clipPath = `inset(0 0 0 ${(eased * 100).toFixed(2)}%)`;
    lctx.save();
    lctx.beginPath();
    lctx.rect(0, 0, x, h);
    lctx.clip();
    lctx.drawImage(drawing, 0, 0, w, h);
    lctx.restore();
    if (sweep < 1) {
      lctx.fillStyle = colorSpark;
      lctx.fillRect(x - 1, 0, 2, h);
    }
  };

  let t = 0;
  let rafId = 0;

  const render = (dt = 0) => {
    bctx.clearRect(0, 0, w, h);
    fctx.clearRect(0, 0, w, h);
    for (const o of ORBITS) {
      drawOrbitHalf(bctx, o, t, false);
      drawOrbitHalf(fctx, o, t, true);
    }
    drawLens(dt);
  };

  if (reducedMotion) {
    render();
    // No sweep: the change is immediate
    wordBtns.forEach((btn) => {
      for (const type of ['pointerenter', 'pointerleave', 'focus', 'blur', 'click']) {
        btn.addEventListener(type, () => {
          render(1);
          render(1);
        });
      }
    });
    return;
  }

  // Once per visit the portrait shows what the underlined words do
  let introduced = true;
  try {
    introduced = sessionStorage.getItem('portraitShown') === '1';
    sessionStorage.setItem('portraitShown', '1');
  } catch {
    // no storage: skip the introduction
  }
  if (!introduced) {
    window.setTimeout(() => {
      if (touched) return;
      activeLens = 'math';
      window.setTimeout(() => {
        if (!touched) activeLens = null;
      }, 1300);
    }, 1600);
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
    render(dt);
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
