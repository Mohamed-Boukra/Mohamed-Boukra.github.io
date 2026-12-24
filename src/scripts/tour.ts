import type { Locale } from './app';

interface TourStop {
  selector: string;
  captionEn: string;
  captionFr: string;
}

const TOUR_STOPS: TourStop[] = [
  { selector: '#about', captionEn: 'Verified record: 2+ years olympiad training and AI research at ENSIA.', captionFr: 'Bilan vérifié : 2+ ans d’olympiades et de recherche IA à l’ENSIA.' },
  { selector: '#journey', captionEn: 'Two parallel tracks: mathematics and informatics olympiads.', captionFr: 'Deux voies parallèles : olympiades de mathématiques et d’informatique.' },
  { selector: '#competitions', captionEn: 'Bronze at BMO 2024, ALMO 2025 organiser, and NAOI 2025 committee.', captionFr: 'Bronze à BMO 2024, organisateur ALMO 2025 et comité NAOI 2025.' },
  { selector: '#project-bea-kyc', captionEn: 'BEA Digital KYC — 2nd place at TechnoCraft 2026.', captionFr: 'BEA Digital KYC — 2e place à TechnoCraft 2026.' },
  { selector: '#project-exam-scheduler', captionEn: 'ENSIA Exam Scheduler — 100% coverage across 780 students.', captionFr: 'Planificateur d’examens ENSIA — 100 % de couverture sur 780 étudiants.' },
  { selector: '#project-notibac', captionEn: 'NotiBac — open-source Android flashcard overlay.', captionFr: 'NotiBac — application Android open-source de révision.' },
  { selector: '#skills', captionEn: 'Core tools proven across multiple projects and systems.', captionFr: 'Outils clés éprouvés sur plusieurs projets et systèmes.' },
  { selector: '#contact', captionEn: 'Pull or click any hanging badge to connect.', captionFr: 'Tirez ou cliquez un badge suspendu pour échanger.' },
];

export function startGuidedTour(lang: Locale): void {
  if (document.getElementById('tour-hud')) return;

  const hud = document.createElement('aside');
  hud.id = 'tour-hud';
  hud.className = 'tour-hud';
  hud.setAttribute('role', 'region');
  hud.setAttribute('aria-label', lang === 'fr' ? 'Visite guidée' : '60-second tour');
  hud.innerHTML = `
    <div class="tour-progress-track"><div class="tour-progress-bar" id="tour-bar"></div></div>
    <div class="tour-hud-body">
      <div class="tour-caption-wrap">
        <span class="tour-step-badge" id="tour-step-num">1 / ${TOUR_STOPS.length}</span>
        <p class="tour-caption" id="tour-caption"></p>
      </div>
      <div class="tour-actions">
        <button type="button" class="cert-btn" id="tour-pause">${lang === 'fr' ? 'Pause' : 'Pause'}</button>
        <button type="button" class="cert-btn" id="tour-next">${lang === 'fr' ? 'Suivant →' : 'Next →'}</button>
        <button type="button" class="btn-ghost" id="tour-exit">${lang === 'fr' ? 'Quitter' : 'Exit'}</button>
      </div>
    </div>
  `;
  document.body.appendChild(hud);

  const bar = document.getElementById('tour-bar');
  const numEl = document.getElementById('tour-step-num');
  const capEl = document.getElementById('tour-caption');
  const pauseBtn = document.getElementById('tour-pause');
  const nextBtn = document.getElementById('tour-next');
  const exitBtn = document.getElementById('tour-exit');

  let idx = 0;
  let paused = false;
  let timer = 0;
  let programmaticScroll = false;

  const reduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const cleanup = () => {
    window.clearTimeout(timer);
    window.removeEventListener('wheel', onUserInterrupt);
    window.removeEventListener('touchmove', onUserInterrupt);
    window.removeEventListener('keydown', onKey);
    hud.remove();
  };

  const onUserInterrupt = () => {
    if (!programmaticScroll) cleanup();
  };

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape') cleanup();
  };

  window.addEventListener('wheel', onUserInterrupt, { passive: true });
  window.addEventListener('touchmove', onUserInterrupt, { passive: true });
  window.addEventListener('keydown', onKey);

  const goTo = (i: number) => {
    if (i >= TOUR_STOPS.length) {
      cleanup();
      return;
    }
    idx = i;
    const stop = TOUR_STOPS[idx]!;
    const el = document.querySelector(stop.selector);
    if (el) {
      programmaticScroll = true;
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
      window.setTimeout(() => {
        programmaticScroll = false;
      }, 650);
    }
    if (numEl) numEl.textContent = `${idx + 1} / ${TOUR_STOPS.length}`;
    if (capEl) capEl.textContent = lang === 'fr' ? stop.captionFr : stop.captionEn;
    if (bar) bar.style.width = `${(((idx + 1) / TOUR_STOPS.length) * 100).toFixed(1)}%`;

    window.clearTimeout(timer);
    if (!paused) {
      timer = window.setTimeout(() => goTo(idx + 1), 6500);
    }
  };

  pauseBtn?.addEventListener('click', () => {
    paused = !paused;
    pauseBtn.textContent = paused
      ? lang === 'fr'
        ? 'Reprendre'
        : 'Resume'
      : lang === 'fr'
        ? 'Pause'
        : 'Pause';
    if (paused) window.clearTimeout(timer);
    else timer = window.setTimeout(() => goTo(idx + 1), 6500);
  });

  nextBtn?.addEventListener('click', () => goTo(idx + 1));
  exitBtn?.addEventListener('click', cleanup);

  goTo(0);
}
