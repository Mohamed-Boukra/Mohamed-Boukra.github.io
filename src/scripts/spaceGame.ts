export interface SpaceSkillInput {
  id: string;
  name: string;
  group: 'languages' | 'aiAndBackend' | 'mobileAndWeb' | 'tools';
  proofs: { id: string; title: string; kind: string; year: number }[];
}

interface PlanetDef {
  id: 'math' | 'info' | 'teaching' | 'mobile' | 'ai';
  nameEn: string;
  nameFr: string;
  started: string;
  x: number;
  y: number;
  radius: number;
  color: string;
  ringColor: string;
  skills: OrbitSkill[];
}

interface OrbitSkill {
  id: string;
  name: string;
  orbitR: number;
  angle: number;
  speed: number;
  collected: boolean;
  lineEn: string;
  lineFr: string;
}

function mapSkillToPlanet(sk: SpaceSkillInput): PlanetDef['id'] {
  if (sk.id === 'csp-ga') return 'math';
  if (sk.id === 'cpp' || sk.id === 'riscv' || sk.id === 'git-linux') return 'info';
  if (sk.id === 'latex') return 'teaching';
  if (sk.group === 'mobileAndWeb' || sk.id === 'dart' || sk.id === 'kotlin' || sk.id === 'javascript' || sk.id === 'html-css') {
    return 'mobile';
  }
  return 'ai';
}

export function initSpaceGame(lang: 'en' | 'fr'): void {
  const canvas = document.getElementById('space-canvas') as HTMLCanvasElement | null;
  const startCard = document.getElementById('space-start-card');
  const startBtn = document.getElementById('space-start-btn');
  const endCard = document.getElementById('space-end-card');
  const endList = document.getElementById('space-end-list');
  const counterEl = document.getElementById('space-counter');
  const logEl = document.getElementById('space-log');
  const toastEl = document.getElementById('space-toast');
  const planetCard = document.getElementById('space-planet-card');
  const pauseBtn = document.getElementById('space-pause');
  const restartBtn = document.getElementById('space-restart');
  const listToggle = document.getElementById('universe-list-toggle');
  const skipBtn = document.getElementById('space-skip-list');
  const spaceWrap = document.getElementById('universe-space-wrap');
  const listWrap = document.getElementById('universe-list-wrap');
  const dataEl = document.getElementById('skills-embedding-data');

  const stickZone = document.getElementById('touch-stick');
  const stickKnob = document.getElementById('touch-stick-knob');
  const boostTouchBtn = document.getElementById('touch-boost');
  const openTouchBtn = document.getElementById('touch-open');

  if (!canvas || !dataEl?.textContent) return;
  const ctx = canvas.getContext('2d');
  const reducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let isList = !ctx || reducedMotion;
  const syncListMode = () => {
    if (spaceWrap) spaceWrap.hidden = isList;
    if (listWrap) listWrap.hidden = !isList;
    if (listToggle) {
      listToggle.setAttribute('aria-pressed', String(isList));
      listToggle.textContent = isList
        ? listToggle.getAttribute('data-label-3d') ?? 'Space game'
        : listToggle.getAttribute('data-label-list') ?? 'List view';
    }
  };
  syncListMode();

  listToggle?.addEventListener('click', () => {
    isList = !isList;
    syncListMode();
  });
  skipBtn?.addEventListener('click', () => {
    isList = true;
    syncListMode();
  });

  if (!ctx || reducedMotion) return;

  const rawSkills = JSON.parse(dataEl.textContent) as SpaceSkillInput[];

  // 5 field planets placed along an easy <2-minute flight route ordered by earliest date in data
  const buildPlanets = (): PlanetDef[] => {
    const defs: PlanetDef[] = [
      { id: 'math', nameEn: 'Mathematics', nameFr: 'Mathématiques', started: '2023-02', x: 320, y: 360, radius: 44, color: '#4d45e2', ringColor: '#9a94ff', skills: [] },
      { id: 'info', nameEn: 'Informatics', nameFr: 'Informatique', started: '2023-09', x: 760, y: 240, radius: 48, color: '#0ea5e9', ringColor: '#7dd3fc', skills: [] },
      { id: 'teaching', nameEn: 'Teaching & Organising', nameFr: 'Enseignement & Org.', started: '2024-06', x: 1180, y: 420, radius: 46, color: '#10b981', ringColor: '#6ee7b7', skills: [] },
      { id: 'mobile', nameEn: 'Mobile & Web', nameFr: 'Mobile & Web', started: '2024', x: 1620, y: 250, radius: 52, color: '#ff5a4e', ringColor: '#fda4af', skills: [] },
      { id: 'ai', nameEn: 'AI & Backend', nameFr: 'IA & Backend', started: '2025', x: 2060, y: 380, radius: 56, color: '#7c3aed', ringColor: '#c4b5fd', skills: [] },
    ];
    const byId = new Map(defs.map((d) => [d.id, d]));

    rawSkills.forEach((sk) => {
      const p = byId.get(mapSkillToPlanet(sk))!;
      const idx = p.skills.length;
      const firstProof = sk.proofs[0];
      p.skills.push({
        id: sk.id,
        name: sk.name,
        orbitR: p.radius + 38 + (idx % 3) * 24,
        angle: idx * 1.4,
        speed: 0.65 + (idx % 3) * 0.18,
        collected: false,
        lineEn: firstProof ? `Used in ${firstProof.title} (${firstProof.year}).` : 'Core systems & engineering foundation.',
        lineFr: firstProof ? `Utilisée dans ${firstProof.title} (${firstProof.year}).` : 'Socle technique et systèmes.',
      });
    });
    return defs;
  };

  let planets = buildPlanets();
  const totalSkills = planets.reduce((acc, p) => acc + p.skills.length, 0);
  let foundCount = 0;

  // Ship state
  const ship = { x: 140, y: 360, vx: 0, vy: 0, angle: 0 };
  let started = false;
  let paused = false;
  let finished = false;
  let openPlanet: PlanetDef | null = null;

  // Parallax starfield
  const stars = Array.from({ length: 140 }, (_, i) => ({
    x: (i * 197) % 2500,
    y: (i * 113) % 900,
    depth: 0.25 + (i % 4) * 0.22,
    r: 1 + (i % 3) * 0.6,
  }));

  const keys = new Set<string>();
  let stickDx = 0;
  let stickDy = 0;
  let touchBoost = false;

  const updateCounter = () => {
    if (counterEl) {
      counterEl.textContent =
        lang === 'fr'
          ? `${foundCount} sur ${totalSkills} compétences trouvées`
          : `${foundCount} of ${totalSkills} skills found`;
    }
  };
  updateCounter();

  const appendLog = (text: string) => {
    if (!logEl) return;
    const li = document.createElement('li');
    li.textContent = text;
    logEl.prepend(li);
    while (logEl.children.length > 5) logEl.removeChild(logEl.lastChild!);
  };

  const showToast = (msg: string) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
  };

  const finishGame = () => {
    finished = true;
    paused = true;
    if (endList) {
      endList.innerHTML = planets
        .map(
          (p) =>
            `<li><strong>${lang === 'fr' ? p.nameFr : p.nameEn}</strong>: ${p.skills
              .map((s) => s.name)
              .join(', ')}</li>`
        )
        .join('');
    }
    if (endCard) endCard.hidden = false;
  };

  const inspectNearestPlanet = () => {
    if (!started || finished) return;
    if (openPlanet) {
      openPlanet = null;
      if (planetCard) planetCard.hidden = true;
      return;
    }
    const nearest = planets.find((p) => Math.hypot(p.x - ship.x, p.y - ship.y) < p.radius + 110);
    if (!nearest || !planetCard) return;
    openPlanet = nearest;
    const collectedHere = nearest.skills.filter((s) => s.collected).length;
    planetCard.innerHTML = `
      <strong>${lang === 'fr' ? nearest.nameFr : nearest.nameEn}</strong>
      <div class="muted" style="font-size:0.8125rem;margin-bottom:0.4rem">${lang === 'fr' ? 'Depuis' : 'Started'} ${nearest.started} · ${collectedHere}/${nearest.skills.length}</div>
      <ul style="margin:0;padding-left:1rem;font-size:0.85rem">
        ${nearest.skills.map((s) => `<li>${s.collected ? '✓ ' : ''}${s.name}</li>`).join('')}
      </ul>
    `;
    planetCard.hidden = false;
  };

  window.addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase();
    keys.add(k);
    if (k === 'e') inspectNearestPlanet();
    if (k === ' ' && started && !finished) e.preventDefault();
  });
  window.addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase()));

  // Touch stick & buttons
  if (stickZone && stickKnob) {
    let stickActive = false;
    const moveStick = (cx: number, cy: number) => {
      const r = stickZone.getBoundingClientRect();
      const mx = cx - (r.left + r.width / 2);
      const my = cy - (r.top + r.height / 2);
      const maxR = r.width * 0.38;
      const dist = Math.hypot(mx, my) || 1;
      const clamped = Math.min(maxR, dist);
      stickDx = (mx / dist) * (clamped / maxR);
      stickDy = (my / dist) * (clamped / maxR);
      stickKnob.style.transform = `translate(${(stickDx * maxR).toFixed(1)}px, ${(stickDy * maxR).toFixed(1)}px)`;
    };
    stickZone.addEventListener('pointerdown', (e) => {
      stickActive = true;
      moveStick(e.clientX, e.clientY);
    });
    window.addEventListener('pointermove', (e) => {
      if (stickActive) moveStick(e.clientX, e.clientY);
    });
    window.addEventListener('pointerup', () => {
      stickActive = false;
      stickDx = 0;
      stickDy = 0;
      stickKnob.style.transform = 'translate(0, 0)';
    });
  }
  boostTouchBtn?.addEventListener('pointerdown', () => (touchBoost = true));
  boostTouchBtn?.addEventListener('pointerup', () => (touchBoost = false));
  openTouchBtn?.addEventListener('click', inspectNearestPlanet);

  startBtn?.addEventListener('click', () => {
    started = true;
    paused = false;
    if (startCard) startCard.hidden = true;
  });

  pauseBtn?.addEventListener('click', () => {
    if (!started || finished) return;
    paused = !paused;
    pauseBtn.textContent = paused
      ? lang === 'fr'
        ? 'Reprendre'
        : 'Resume'
      : lang === 'fr'
        ? 'Pause'
        : 'Pause';
  });

  const resetGame = () => {
    planets = buildPlanets();
    foundCount = 0;
    ship.x = 140;
    ship.y = 360;
    ship.vx = 0;
    ship.vy = 0;
    ship.angle = 0;
    finished = false;
    paused = false;
    started = true;
    openPlanet = null;
    if (startCard) startCard.hidden = true;
    if (endCard) endCard.hidden = true;
    if (planetCard) planetCard.hidden = true;
    if (toastEl) toastEl.hidden = true;
    if (logEl) logEl.innerHTML = '';
    updateCounter();
  };
  restartBtn?.addEventListener('click', resetGame);
  document.getElementById('space-end-restart')?.addEventListener('click', resetGame);

  const resize = () => {
    const r = canvas.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) {
      canvas.width = Math.round(r.width * Math.min(window.devicePixelRatio || 1, 2));
      canvas.height = Math.round(r.height * Math.min(window.devicePixelRatio || 1, 2));
    }
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  const drawPlanetGlyph = (p: PlanetDef) => {
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.65)';
    ctx.lineWidth = 1.6;
    if (p.id === 'math') {
      ctx.beginPath();
      ctx.moveTo(-14, 12);
      ctx.lineTo(0, -14);
      ctx.lineTo(14, 12);
      ctx.closePath();
      ctx.stroke();
    } else if (p.id === 'info') {
      ctx.strokeRect(-14, -10, 28, 20);
      ctx.beginPath();
      ctx.moveTo(-8, 0);
      ctx.lineTo(-2, -4);
      ctx.moveTo(-8, 0);
      ctx.lineTo(-2, 4);
      ctx.moveTo(4, 4);
      ctx.lineTo(10, 4);
      ctx.stroke();
    } else if (p.id === 'teaching') {
      ctx.beginPath();
      ctx.moveTo(-16, -6);
      ctx.lineTo(16, -6);
      ctx.moveTo(-12, 4);
      ctx.lineTo(10, 4);
      ctx.stroke();
    } else if (p.id === 'mobile') {
      ctx.strokeRect(-9, -15, 18, 30);
      ctx.beginPath();
      ctx.arc(0, 10, 2, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(-10, -4, 4, 0, Math.PI * 2);
      ctx.arc(10, -4, 4, 0, Math.PI * 2);
      ctx.arc(0, 10, 4, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  };

  let lastTs = performance.now();
  const frame = (now: number) => {
    const dt = Math.min(0.05, (now - lastTs) / 1000);
    lastTs = now;

    if (!isList && document.visibilityState !== 'hidden') {
      const w = canvas.width;
      const h = canvas.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const vw = w / dpr;
      const vh = h / dpr;

      if (started && !paused && !finished) {
        let ax = stickDx;
        let ay = stickDy;
        if (keys.has('arrowleft') || keys.has('a')) ax -= 1;
        if (keys.has('arrowright') || keys.has('d')) ax += 1;
        if (keys.has('arrowup') || keys.has('w')) ay -= 1;
        if (keys.has('arrowdown') || keys.has('s')) ay += 1;

        const boosting = keys.has(' ') || touchBoost;
        const accel = boosting ? 760 : 460;
        ship.vx += ax * accel * dt;
        ship.vy += ay * accel * dt;
        ship.vx *= Math.pow(0.08, dt);
        ship.vy *= Math.pow(0.08, dt);
        ship.x = Math.max(40, Math.min(2320, ship.x + ship.vx * dt));
        ship.y = Math.max(40, Math.min(680, ship.y + ship.vy * dt));
        if (Math.hypot(ship.vx, ship.vy) > 12) {
          ship.angle = Math.atan2(ship.vy, ship.vx);
        }

        // Orbit & collect skills
        for (const p of planets) {
          for (const sk of p.skills) {
            sk.angle += sk.speed * dt;
            if (!sk.collected) {
              const sx = p.x + Math.cos(sk.angle) * sk.orbitR;
              const sy = p.y + Math.sin(sk.angle) * sk.orbitR;
              if (Math.hypot(ship.x - sx, ship.y - sy) < 30) {
                sk.collected = true;
                foundCount++;
                updateCounter();
                const line = lang === 'fr' ? sk.lineFr : sk.lineEn;
                showToast(`${sk.name}: ${line}`);
                appendLog(`${sk.name} — ${line}`);
                if (foundCount >= totalSkills) finishGame();
              }
            }
          }
        }
      }

      // Render
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.fillStyle = '#090b1a';
      ctx.fillRect(0, 0, vw, vh);

      const camX = ship.x - vw * 0.42;
      const camY = ship.y - vh * 0.5;

      // Parallax stars
      ctx.fillStyle = 'rgba(220, 226, 255, 0.72)';
      for (const st of stars) {
        const sx = ((st.x - camX * st.depth) % vw + vw) % vw;
        const sy = ((st.y - camY * st.depth) % vh + vh) % vh;
        ctx.beginPath();
        ctx.arc(sx, sy, st.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.save();
      ctx.translate(-camX, -camY);

      // Route path connecting planets chronologically
      ctx.strokeStyle = 'rgba(154, 148, 255, 0.25)';
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 8]);
      ctx.beginPath();
      planets.forEach((p, idx) => {
        if (idx === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      });
      ctx.stroke();
      ctx.setLineDash([]);

      // Planets & orbiting skills
      for (const p of planets) {
        ctx.save();
        ctx.translate(p.x, p.y);

        const grad = ctx.createRadialGradient(-p.radius * 0.3, -p.radius * 0.3, 6, 0, 0, p.radius);
        grad.addColorStop(0, p.ringColor);
        grad.addColorStop(1, p.color);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, p.radius, 0, Math.PI * 2);
        ctx.fill();

        drawPlanetGlyph(p);

        ctx.fillStyle = '#eef1f7';
        ctx.font = '700 13px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(lang === 'fr' ? p.nameFr : p.nameEn, 0, p.radius + 20);
        ctx.restore();

        for (const sk of p.skills) {
          const sx = p.x + Math.cos(sk.angle) * sk.orbitR;
          const sy = p.y + Math.sin(sk.angle) * sk.orbitR;
          ctx.beginPath();
          ctx.arc(sx, sy, sk.collected ? 6 : 9, 0, Math.PI * 2);
          ctx.fillStyle = sk.collected ? 'rgba(110, 231, 183, 0.45)' : '#ffffff';
          ctx.fill();
          ctx.lineWidth = 2;
          ctx.strokeStyle = sk.collected ? '#10b981' : p.ringColor;
          ctx.stroke();

          if (!sk.collected) {
            ctx.fillStyle = '#e5e7eb';
            ctx.font = '600 11px system-ui, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(sk.name, sx, sy - 13);
          }
        }
      }

      // Ship
      ctx.save();
      ctx.translate(ship.x, ship.y);
      ctx.rotate(ship.angle);
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#9a94ff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(15, 0);
      ctx.lineTo(-10, -9);
      ctx.lineTo(-6, 0);
      ctx.lineTo(-10, 9);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      ctx.restore();

      // Mini-map (top-right) + arrow toward next planet with uncollected skills
      const mmW = 148;
      const mmH = 54;
      const mmX = vw - mmW - 14;
      const mmY = 14;
      ctx.fillStyle = 'rgba(14, 16, 48, 0.8)';
      ctx.strokeStyle = 'rgba(154, 148, 255, 0.45)';
      ctx.fillRect(mmX, mmY, mmW, mmH);
      ctx.strokeRect(mmX, mmY, mmW, mmH);

      for (const p of planets) {
        const px = mmX + (p.x / 2400) * mmW;
        const py = mmY + (p.y / 720) * mmH;
        const done = p.skills.every((s) => s.collected);
        ctx.fillStyle = done ? '#10b981' : p.ringColor;
        ctx.beginPath();
        ctx.arc(px, py, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(mmX + (ship.x / 2400) * mmW, mmY + (ship.y / 720) * mmH, 3, 0, Math.PI * 2);
      ctx.fill();

      const nextPlanet = planets.find((p) => p.skills.some((s) => !s.collected));
      if (nextPlanet && started && !finished) {
        const ang = Math.atan2(nextPlanet.y - ship.y, nextPlanet.x - ship.x);
        ctx.save();
        ctx.translate(vw / 2, 30);
        ctx.rotate(ang);
        ctx.fillStyle = '#9a94ff';
        ctx.beginPath();
        ctx.moveTo(12, 0);
        ctx.lineTo(-6, -6);
        ctx.lineTo(-6, 6);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      ctx.restore();
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
