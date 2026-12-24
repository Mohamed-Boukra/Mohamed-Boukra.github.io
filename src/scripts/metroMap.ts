import {
  METRO_LINES,
  METRO_STATIONS,
  findMetroRoute,
  getMetroLabel,
  getStationLineCount,
  type MetroLine,
} from '../lib/metroMapData';

export function initMetroMap(lang: 'en' | 'fr'): void {
  const viewport = document.getElementById('metro-viewport');
  const svg = document.getElementById('metro-svg') as SVGSVGElement | null;
  const world = document.getElementById('metro-world') as SVGGElement | null;
  const detailEl = document.getElementById('skills-detail');
  const searchInput = document.getElementById('skills-search') as HTMLInputElement | null;
  const resetBtn = document.getElementById('universe-reset');
  const listToggle = document.getElementById('universe-list-toggle');
  const spaceWrap = document.getElementById('universe-space-wrap');
  const listWrap = document.getElementById('universe-list-wrap');

  const lineSelect = document.getElementById('metro-line-select') as HTMLSelectElement | null;
  const playBtn = document.getElementById('metro-play');
  const prevBtn = document.getElementById('metro-prev');
  const nextBtn = document.getElementById('metro-next');
  const routeFrom = document.getElementById('metro-route-from') as HTMLSelectElement | null;
  const routeTo = document.getElementById('metro-route-to') as HTMLSelectElement | null;
  const routeBtn = document.getElementById('metro-route-go');
  const routeClear = document.getElementById('metro-route-clear');
  const zoomInBtn = document.getElementById('metro-zoom-in');
  const zoomOutBtn = document.getElementById('metro-zoom-out');
  const trainGroup = document.getElementById('metro-train') as SVGGElement | null;

  if (!viewport || !svg || !world || !detailEl) return;

  const reducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let isList = false;

  const syncListMode = () => {
    if (spaceWrap) spaceWrap.hidden = isList;
    if (listWrap) listWrap.hidden = !isList;
    if (listToggle) {
      listToggle.setAttribute('aria-pressed', String(isList));
      listToggle.textContent = isList
        ? listToggle.getAttribute('data-label-3d') ?? 'Metro map'
        : listToggle.getAttribute('data-label-list') ?? 'List view';
    }
  };
  syncListMode();

  listToggle?.addEventListener('click', () => {
    isList = !isList;
    syncListMode();
  });

  // Pan & zoom state (SVG viewBox is 0..1320 x 0..640)
  let scale = 1;
  let panX = 0;
  let panY = 0;

  const applyTransform = (animate = false) => {
    world.style.transition = animate && !reducedMotion ? 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)' : 'none';
    world.setAttribute('transform', `translate(${panX.toFixed(1)}, ${panY.toFixed(1)}) scale(${scale.toFixed(3)})`);
  };

  const centerOn = (x: number, y: number, nextScale = 1.45) => {
    scale = Math.max(0.75, Math.min(2.6, nextScale));
    panX = 660 - x * scale;
    panY = 320 - y * scale;
    applyTransform(true);
  };

  const resetView = () => {
    scale = 1;
    panX = 0;
    panY = 0;
    applyTransform(true);
    svg.querySelectorAll('.is-dimmed, .is-route-lit, .is-selected').forEach((el) => {
      el.classList.remove('is-dimmed', 'is-route-lit', 'is-selected');
    });
    if (trainGroup) trainGroup.setAttribute('opacity', '0');
  };

  resetBtn?.addEventListener('click', resetView);
  zoomInBtn?.addEventListener('click', () => {
    centerOn((660 - panX) / scale, (320 - panY) / scale, scale * 1.25);
  });
  zoomOutBtn?.addEventListener('click', () => {
    centerOn((660 - panX) / scale, (320 - panY) / scale, scale / 1.25);
  });

  // Mouse / touch pan & pinch
  let dragging = false;
  let dragMoved = false;
  let startX = 0;
  let startY = 0;
  let startPanX = 0;
  let startPanY = 0;
  let pinchDist = 0;

  const toSvgDelta = (px: number, py: number) => {
    const r = svg.getBoundingClientRect();
    return {
      dx: (px / Math.max(r.width, 1)) * 1320,
      dy: (py / Math.max(r.height, 1)) * 640,
    };
  };

  svg.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    dragging = true;
    dragMoved = false;
    startX = e.clientX;
    startY = e.clientY;
    startPanX = panX;
    startPanY = panY;
  });

  window.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    if (Math.hypot(e.clientX - startX, e.clientY - startY) > 5) dragMoved = true;
    const { dx, dy } = toSvgDelta(e.clientX - startX, e.clientY - startY);
    panX = startPanX + dx;
    panY = startPanY + dy;
    applyTransform(false);
  });

  window.addEventListener('pointerup', () => {
    dragging = false;
  });

  svg.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.12 : 0.89;
      const nextScale = Math.max(0.75, Math.min(2.6, scale * factor));
      const cx = (660 - panX) / scale;
      const cy = (320 - panY) / scale;
      scale = nextScale;
      panX = 660 - cx * scale;
      panY = 320 - cy * scale;
      applyTransform(false);
    },
    { passive: false }
  );

  svg.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length === 2) {
        const a = e.touches[0]!;
        const b = e.touches[1]!;
        pinchDist = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
      }
    },
    { passive: true }
  );

  svg.addEventListener(
    'touchmove',
    (e) => {
      if (e.touches.length === 2 && pinchDist > 0) {
        const a = e.touches[0]!;
        const b = e.touches[1]!;
        const d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
        const factor = d / pinchDist;
        pinchDist = d;
        const cx = (660 - panX) / scale;
        const cy = (320 - panY) / scale;
        scale = Math.max(0.75, Math.min(2.6, scale * factor));
        panX = 660 - cx * scale;
        panY = 320 - cy * scale;
        applyTransform(false);
      }
    },
    { passive: true }
  );

  // Opening chronological line-draw animation
  const linePaths = Array.from(svg.querySelectorAll<SVGPathElement>('[data-metro-line-path]'));
  if (!reducedMotion) {
    linePaths.forEach((p, idx) => {
      const len = p.getTotalLength();
      const origDash = p.getAttribute('data-orig-dash') ?? '';
      p.style.strokeDasharray = `${len}`;
      p.style.strokeDashoffset = `${len}`;
      p.style.transition = `stroke-dashoffset 0.9s cubic-bezier(0.22, 1, 0.36, 1) ${(idx * 0.16).toFixed(2)}s`;
      requestAnimationFrame(() => {
        p.style.strokeDashoffset = '0';
      });
      window.setTimeout(() => {
        p.style.transition = '';
        p.style.strokeDasharray = origDash === 'none' ? '' : origDash;
        p.style.strokeDashoffset = '';
      }, 1150 + idx * 160);
    });
  }

  // Station selection
  const selectStation = (stationId: string) => {
    const st = METRO_STATIONS.find((s) => s.id === stationId);
    if (!st) return;

    svg.querySelectorAll('[data-station-id]').forEach((el) => {
      el.classList.toggle('is-selected', el.getAttribute('data-station-id') === stationId);
    });
    centerOn(st.x, st.y, Math.max(scale, 1.35));

    const linesHere = METRO_LINES.filter((l) => l.stops.some((s) => s.stationId === stationId));
    const count = getStationLineCount(stationId);
    const itemsHtml = linesHere.length
      ? `<ul class="skills-detail-list">${linesHere
          .map((l) => {
            const note = l.stops.find((s) => s.stationId === stationId);
            return `<li>
              <span class="metro-dot-inline" style="background:${l.color}"></span>
              <strong><a href="/${lang}/${l.entryId === 'naoi-2025' ? '#journey' : `#project-${l.entryId}`}">${getMetroLabel(l, lang)}</a></strong>
              <span class="muted">(${l.year})</span>
              ${note ? `<div class="muted" style="font-size:0.8125rem;margin-top:0.15rem">${lang === 'fr' ? note.fr : note.en}</div>` : ''}
            </li>`;
          })
          .join('')}</ul>`
      : `<p class="muted">${lang === 'fr' ? 'Compétence système / infrastructure sans ligne de projet dédiée.' : 'Systems / infrastructure skill with no dedicated project line.'}</p>`;

    detailEl.innerHTML = `
      <strong>${st.label}</strong>
      <div class="muted" style="font-size:0.8125rem;margin:0.2rem 0 0.65rem">
        ${lang === 'fr' ? 'Première utilisation' : 'First used'}: ${st.year} · ${
          count >= 2
            ? lang === 'fr'
              ? `Pôle d'échange (${count} lignes)`
              : `Interchange (${count} lines)`
            : `${count} ${lang === 'fr' ? 'ligne' : 'line'}`
        }
      </div>
      ${itemsHtml}
    `;
  };

  svg.querySelectorAll<SVGGElement>('[data-station-id]').forEach((el) => {
    el.addEventListener('click', () => {
      if (dragMoved) return;
      const id = el.getAttribute('data-station-id');
      if (id) selectStation(id);
    });
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const id = el.getAttribute('data-station-id');
        if (id) selectStation(id);
      }
    });
  });

  // Search
  searchInput?.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) return;
    const match = METRO_STATIONS.find((s) => s.label.toLowerCase().includes(q) || s.id.includes(q));
    if (match) selectStation(match.id);
  });

  // Ride a line (train animation + camera follow)
  let rideLine: MetroLine = METRO_LINES[0]!;
  let stopIdx = 0;
  let playing = false;
  let playTimer = 0;

  const moveTrainToStop = (line: MetroLine, idx: number) => {
    const safeIdx = ((idx % line.stops.length) + line.stops.length) % line.stops.length;
    stopIdx = safeIdx;
    const stop = line.stops[safeIdx]!;
    const st = METRO_STATIONS.find((s) => s.id === stop.stationId);
    if (!st) return;

    svg.querySelectorAll('[data-metro-line-id]').forEach((el) => {
      const match = el.getAttribute('data-metro-line-id') === line.id;
      el.classList.toggle('is-dimmed', !match);
      el.classList.toggle('is-route-lit', match);
    });
    svg.querySelectorAll('[data-station-id]').forEach((el) => {
      el.classList.toggle('is-selected', el.getAttribute('data-station-id') === st.id);
    });

    if (trainGroup) {
      trainGroup.setAttribute('opacity', '1');
      trainGroup.style.transition = reducedMotion ? 'none' : 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)';
      trainGroup.setAttribute('transform', `translate(${st.x}, ${st.y})`);
    }
    centerOn(st.x, st.y, 1.45);

    detailEl.innerHTML = `
      <div class="muted" style="font-size:0.75rem;text-transform:uppercase;letter-spacing:0.06em">${getMetroLabel(line, lang)} · ${safeIdx + 1}/${line.stops.length}</div>
      <strong style="display:block;margin-top:0.2rem">${st.label}</strong>
      <p style="margin-top:0.5rem;font-size:0.9rem">${lang === 'fr' ? stop.fr : stop.en}</p>
      <p style="margin-top:0.65rem"><a href="/${lang}/${line.entryId === 'naoi-2025' ? '#journey' : `#project-${line.entryId}`}">${lang === 'fr' ? 'Voir dans le portfolio' : 'View in portfolio'} →</a></p>
    `;
  };

  const stopPlay = () => {
    playing = false;
    window.clearInterval(playTimer);
    if (playBtn) playBtn.textContent = lang === 'fr' ? 'Lire' : 'Play';
  };

  lineSelect?.addEventListener('change', () => {
    stopPlay();
    rideLine = METRO_LINES.find((l) => l.id === lineSelect.value) ?? METRO_LINES[0]!;
    moveTrainToStop(rideLine, 0);
  });

  prevBtn?.addEventListener('click', () => {
    stopPlay();
    moveTrainToStop(rideLine, stopIdx - 1);
  });

  nextBtn?.addEventListener('click', () => {
    stopPlay();
    moveTrainToStop(rideLine, stopIdx + 1);
  });

  playBtn?.addEventListener('click', () => {
    if (playing) {
      stopPlay();
      return;
    }
    playing = true;
    playBtn.textContent = lang === 'fr' ? 'Pause' : 'Pause';
    moveTrainToStop(rideLine, stopIdx);
    playTimer = window.setInterval(() => {
      if (stopIdx + 1 >= rideLine.stops.length) {
        stopPlay();
      } else {
        moveTrainToStop(rideLine, stopIdx + 1);
      }
    }, 1700);
  });

  // Route planner
  routeBtn?.addEventListener('click', () => {
    stopPlay();
    if (!routeFrom || !routeTo) return;
    const fromId = routeFrom.value;
    const toId = routeTo.value;
    const res = findMetroRoute(fromId, toId);

    if (!res.found) {
      resetView();
      const fromLabel = METRO_STATIONS.find((s) => s.id === fromId)?.label ?? fromId;
      const toLabel = METRO_STATIONS.find((s) => s.id === toId)?.label ?? toId;
      detailEl.innerHTML = `
        <strong>${lang === 'fr' ? 'Aucun itinéraire trouvé' : 'No connecting route'}</strong>
        <p class="muted" style="margin-top:0.4rem">
          ${lang === 'fr'
            ? `Aucun projet ou rôle ne relie actuellement ${fromLabel} et ${toLabel}.`
            : `No project or olympiad line currently connects ${fromLabel} and ${toLabel}.`}
        </p>
      `;
      return;
    }

    const usedLines = new Set(res.steps.map((s) => s.viaLineId).filter(Boolean));
    const usedStations = new Set(res.steps.map((s) => s.stationId));

    svg.querySelectorAll('[data-metro-line-id]').forEach((el) => {
      const id = el.getAttribute('data-metro-line-id') ?? '';
      el.classList.toggle('is-dimmed', !usedLines.has(id));
      el.classList.toggle('is-route-lit', usedLines.has(id));
    });
    svg.querySelectorAll('[data-station-id]').forEach((el) => {
      const id = el.getAttribute('data-station-id') ?? '';
      el.classList.toggle('is-selected', usedStations.has(id));
    });

    const routeHtml = res.steps
      .map((s) => {
        const st = METRO_STATIONS.find((x) => x.id === s.stationId);
        const line = s.viaLineId ? METRO_LINES.find((l) => l.id === s.viaLineId) : null;
        return `<li>
          <strong>${st?.label ?? s.stationId}</strong>
          ${line ? `<span class="muted"> — ${lang === 'fr' ? 'via' : 'via'} <span style="color:${line.color};font-weight:600">${getMetroLabel(line, lang)}</span></span>` : ''}
        </li>`;
      })
      .join('');

    detailEl.innerHTML = `
      <strong>${lang === 'fr' ? 'Itinéraire trouvé' : 'Route found'}</strong>
      <ul class="skills-detail-list" style="margin-top:0.5rem">${routeHtml}</ul>
    `;
  });

  routeClear?.addEventListener('click', () => {
    stopPlay();
    resetView();
    detailEl.innerHTML = `<p class="muted">${lang === 'fr' ? 'Sélectionnez une station ou tracez un itinéraire.' : 'Select a station or plan a route between two skills.'}</p>`;
  });
}
