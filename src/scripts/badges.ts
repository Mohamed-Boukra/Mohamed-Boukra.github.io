import type { Locale } from '../lib/data';
import { playUiClick } from './sound';

interface RopeNode {
  x: number;
  y: number;
  oldX: number;
  oldY: number;
  pinned?: boolean;
}

interface HangingBadge {
  el: HTMLElement;
  btn: HTMLButtonElement;
  pathEl: SVGPathElement;
  anchorX: number;
  anchorY: number;
  nodes: RopeNode[];
  segLen: number;
  angle: number;
}

export function initBadges(lang: Locale): void {
  const stage = document.getElementById('contact-badges-stage');
  const svg = document.getElementById('badges-lanyards-svg');
  const cardEls = Array.from(document.querySelectorAll<HTMLElement>('[data-badge-item]'));
  if (!stage || !cardEls.length) return;

  // Live Algiers local time
  const timeEl = document.getElementById('algiers-time');
  const updateAlgiersTime = () => {
    if (!timeEl) return;
    timeEl.textContent = new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-GB', {
      timeZone: 'Africa/Algiers',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date());
  };
  updateAlgiersTime();
  window.setInterval(updateAlgiersTime, 30000);

  // Badge flip & actions (works on all screen sizes + reduced motion)
  const activateBadge = async (item: HTMLElement, btn: HTMLButtonElement) => {
    playUiClick(420, 0.03);
    const kind = item.dataset.badgeKind;
    const flipped = item.classList.toggle('is-flipped');
    btn.setAttribute('aria-pressed', String(flipped));

    if (kind === 'email') {
      const email = item.dataset.email ?? '';
      const feedback = item.querySelector<HTMLElement>('[data-badge-feedback]');
      if (email) {
        try {
          await navigator.clipboard.writeText(email);
          if (feedback) {
            feedback.textContent = lang === 'fr' ? 'Copié !' : 'Copied!';
          }
        } catch {
          // ignore clipboard denial
        }
      }
    } else if (kind === 'phone') {
      const b64 = item.dataset.phoneB64;
      const out = item.querySelector<HTMLElement>('[data-phone-display]');
      if (b64 && out && !out.dataset.decoded) {
        try {
          const decoded = atob(b64);
          out.textContent = decoded;
          out.dataset.decoded = '1';
        } catch {
          // ignore
        }
      }
    } else if (kind === 'algiers') {
      updateAlgiersTime();
    }
  };

  // Click handler for keyboard & non-physics mode
  const reducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isPhysicsActive = () => window.innerWidth >= 720 && !reducedMotion;

  cardEls.forEach((item) => {
    const btn = item.querySelector<HTMLButtonElement>('.badge-flip-btn');
    if (!btn) return;
    btn.addEventListener('click', () => {
      if (item.dataset.skipNextClick === '1') {
        item.dataset.skipNextClick = '0';
        return;
      }
      void activateBadge(item, btn);
    });
  });

  if (!svg || reducedMotion) return;

  const NS = 'http://www.w3.org/2000/svg';
  const badges: HangingBadge[] = [];

  const setupPhysics = () => {
    svg.innerHTML = '';
    badges.length = 0;
    const stageRect = stage.getBoundingClientRect();
    if (stageRect.width < 100) return;

    const count = cardEls.length;
    const colW = stageRect.width / count;

    cardEls.forEach((el, idx) => {
      const btn = el.querySelector<HTMLButtonElement>('.badge-flip-btn');
      if (!btn) return;
      const anchorX = colW * (idx + 0.5);
      const anchorY = 12;
      const segLen = 18;
      const nodes: RopeNode[] = [];
      for (let i = 0; i < 5; i++) {
        nodes.push({
          x: anchorX,
          y: anchorY + i * segLen,
          oldX: anchorX,
          oldY: anchorY + i * segLen,
          pinned: i === 0,
        });
      }
      const pathEl = document.createElementNS(NS, 'path');
      pathEl.setAttribute('fill', 'none');
      pathEl.setAttribute('stroke', 'currentColor');
      pathEl.setAttribute('stroke-width', '2.4');
      pathEl.setAttribute('stroke-linecap', 'round');
      svg.appendChild(pathEl);

      badges.push({ el, btn, pathEl, anchorX, anchorY, nodes, segLen, angle: 0 });
    });
  };

  setupPhysics();
  window.addEventListener('resize', setupPhysics, { passive: true });

  // Swing on appear (gentle synchronized breeze so badges never collide)
  const section = document.getElementById('contact');
  if (section && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          badges.forEach((b, i) => {
            const tail = b.nodes[b.nodes.length - 1]!;
            tail.oldX -= 2.2 + i * 0.25;
          });
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(section);
  }

  // Pointer sway & drag/flick
  let dragged: HangingBadge | null = null;
  let dragStartX = 0;
  let dragStartY = 0;
  let lastPointerX = 0;

  stage.addEventListener('pointermove', (e) => {
    if (!isPhysicsActive()) return;
    const rect = stage.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    if (dragged) {
      const tail = dragged.nodes[dragged.nodes.length - 1]!;
      tail.oldX = tail.x;
      tail.oldY = tail.y;
      tail.x = px;
      tail.y = Math.max(dragged.anchorY + 32, py);
      return;
    }

    const vx = Math.max(-18, Math.min(18, px - lastPointerX));
    lastPointerX = px;
    for (const b of badges) {
      const tail = b.nodes[b.nodes.length - 1]!;
      const dist = Math.hypot(px - tail.x, py - tail.y);
      if (dist < 140) {
        tail.x += vx * 0.06;
      }
    }
  });

  cardEls.forEach((el, idx) => {
    el.addEventListener('pointerdown', (e) => {
      if (!isPhysicsActive()) return;
      if ((e.target as HTMLElement).closest('a')) return;
      dragged = badges[idx] ?? null;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
    });
  });

  window.addEventListener('pointerup', (e) => {
    if (!dragged) return;
    const moved = Math.hypot(e.clientX - dragStartX, e.clientY - dragStartY);
    if (moved > 6) {
      dragged.el.dataset.skipNextClick = '1';
    }
    dragged = null;
  });

  const step = () => {
    if (isPhysicsActive() && document.visibilityState !== 'hidden' && badges.length > 0) {
      stage.classList.add('is-physics');
      for (const b of badges) {
        // Verlet integration
        for (const n of b.nodes) {
          if (n.pinned) continue;
          const vx = (n.x - n.oldX) * 0.985;
          const vy = (n.y - n.oldY) * 0.985;
          n.oldX = n.x;
          n.oldY = n.y;
          n.x += vx;
          n.y += vy + 0.65; // gravity
        }
        // Distance constraints
        for (let iter = 0; iter < 5; iter++) {
          for (let i = 0; i < b.nodes.length - 1; i++) {
            const n1 = b.nodes[i]!;
            const n2 = b.nodes[i + 1]!;
            const dx = n2.x - n1.x;
            const dy = n2.y - n1.y;
            const dist = Math.hypot(dx, dy) || 1;
            const diff = (dist - b.segLen) / dist;
            if (n1.pinned) {
              n2.x -= dx * diff;
              n2.y -= dy * diff;
            } else {
              n1.x += dx * diff * 0.5;
              n1.y += dy * diff * 0.5;
              n2.x -= dx * diff * 0.5;
              n2.y -= dy * diff * 0.5;
            }
          }
        }

        // Update lanyard SVG path & badge transform
        const pts = b.nodes.map((n, i) => `${i === 0 ? 'M' : 'L'}${n.x.toFixed(1)},${n.y.toFixed(1)}`).join(' ');
        b.pathEl.setAttribute('d', pts);

        const prev = b.nodes[b.nodes.length - 2]!;
        const tail = b.nodes[b.nodes.length - 1]!;
        const maxSwing = (stage.getBoundingClientRect().width / Math.max(1, badges.length)) * 0.32;
        tail.x = Math.max(b.anchorX - maxSwing, Math.min(b.anchorX + maxSwing, tail.x));
        const targetAngle = Math.atan2(tail.x - prev.x, tail.y - prev.y) * 0.55;
        b.angle += (targetAngle - b.angle) * 0.2;

        b.el.style.left = `${tail.x.toFixed(1)}px`;
        b.el.style.top = `${tail.y.toFixed(1)}px`;
        b.el.style.transform = `translate(-50%, 0) rotate(${(-b.angle).toFixed(3)}rad)`;
      }
    } else {
      stage.classList.remove('is-physics');
      for (const b of badges) {
        b.el.style.left = '';
        b.el.style.top = '';
        b.el.style.transform = '';
      }
    }
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
