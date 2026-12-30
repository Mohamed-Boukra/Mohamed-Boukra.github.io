export function initHeadGuide(): void {
  const wrap = document.getElementById('head-guide');
  const trigger = document.getElementById('head-guide-btn');
  const canvasWrap = document.getElementById('head-guide-canvas-wrap');
  const ring = document.getElementById('head-guide-ring') as SVGCircleElement | null;
  const menu = document.getElementById('head-guide-menu');
  if (!wrap || !trigger || !canvasWrap || !menu) return;

  const reducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const circumference = 2 * Math.PI * 28;
  if (ring) {
    ring.style.strokeDasharray = String(circumference);
    ring.style.strokeDashoffset = String(circumference);
  }

  let spriteLoaded = false;
  let targetCol = 4; // center column (0..8)
  let targetRow = 2; // center row (0..4)
  let curCol = 4;
  let curRow = 2;
  const loadSpriteHead = () => {
    if (spriteLoaded) return;
    spriteLoaded = true;

    const img = new Image();
    img.src = '/images/head-sprite.webp';
    img.decoding = 'async';

    const canvas = document.createElement('canvas');
    canvas.className = 'head-guide-canvas';
    canvas.width = 320;
    canvas.height = 320;
    canvas.setAttribute('aria-hidden', 'true');
    canvasWrap.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const COLS = 9;
    const ROWS = 5;
    const FRAME = 320;

    const drawFrame = () => {
      if (!img.complete || img.naturalWidth === 0) return;
      ctx.clearRect(0, 0, FRAME, FRAME);

      const c0 = Math.max(0, Math.min(COLS - 1, Math.round(curCol)));
      const r0 = Math.max(0, Math.min(ROWS - 1, Math.round(curRow)));
      const c1 = Math.max(0, Math.min(COLS - 1, targetCol));
      const r1 = Math.max(0, Math.min(ROWS - 1, targetRow));

      const blend = Math.min(1, Math.hypot(curCol - c0, curRow - r0));
      ctx.globalAlpha = 1;
      ctx.drawImage(img, c0 * FRAME, r0 * FRAME, FRAME, FRAME, 0, 0, FRAME, FRAME);
      if ((c1 !== c0 || r1 !== r0) && blend > 0.05) {
        ctx.globalAlpha = blend * 0.45;
        ctx.drawImage(img, c1 * FRAME, r1 * FRAME, FRAME, FRAME, 0, 0, FRAME, FRAME);
        ctx.globalAlpha = 1;
      }
    };

    const tick = () => {
      if (document.visibilityState !== 'hidden' && !wrap.hidden) {
        curCol += (targetCol - curCol) * 0.16;
        curRow += (targetRow - curRow) * 0.16;
        drawFrame();
      }
      if (!reducedMotion) requestAnimationFrame(tick);
    };

    img.addEventListener('load', () => {
      drawFrame();
      if (!reducedMotion) requestAnimationFrame(tick);
    });
  };

  // Show after leaving hero + update reading progress ring
  const hero = document.getElementById('hero');
  // Where the margin is too narrow for the head, it steps aside while reading down
  // and comes back when scrolling up.
  const roomy = window.matchMedia('(min-width: 1280px)');
  let lastY = window.scrollY;
  let goingUp = false;
  const updateVisibility = () => {
    const y = window.scrollY;
    if (Math.abs(y - lastY) > 6) {
      goingUp = y < lastY;
      lastY = y;
    }
    const heroBottom = hero ? hero.getBoundingClientRect().bottom : 0;
    const shouldShow = heroBottom < 120 && (roomy.matches || goingUp || !menu.hidden);
    wrap.hidden = !shouldShow;
    if (shouldShow && !spriteLoaded) loadSpriteHead();

    if (ring) {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.max(0, Math.min(1, window.scrollY / max));
      ring.style.strokeDashoffset = String(circumference * (1 - pct));
    }
  };
  updateVisibility();
  window.addEventListener('scroll', updateVisibility, { passive: true });

  // Look toward pointer using 9x5 sprite grid
  window.addEventListener(
    'pointermove',
    (e) => {
      if (wrap.hidden) return;
      const r = wrap.getBoundingClientRect();
      const dx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / Math.max(window.innerWidth * 0.45, 1)));
      const dy = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / Math.max(window.innerHeight * 0.45, 1)));
      targetCol = Math.round(((dx + 1) / 2) * 8);
      targetRow = Math.round(((dy + 1) / 2) * 4);
    },
    { passive: true }
  );

  // Menu toggle
  trigger.addEventListener('click', () => {
    const open = menu.hidden;
    menu.hidden = !open;
    trigger.setAttribute('aria-expanded', String(open));
  });

  const closeMenu = () => {
    menu.hidden = true;
    trigger.setAttribute('aria-expanded', 'false');
  };
  document.addEventListener('click', (e) => {
    if (!menu.hidden && !wrap.contains(e.target as Node)) closeMenu();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || menu.hidden) return;
    closeMenu();
    trigger.focus({ preventScroll: true });
  });

  menu.querySelectorAll('a, button').forEach((item) => {
    item.addEventListener('click', closeMenu);
  });

  document.getElementById('head-guide-terminal')?.addEventListener('click', () => {
    document.getElementById('terminal-toggle')?.click();
  });

  document.getElementById('head-guide-top')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  });
}
