import type { Locale } from './data';

export interface MetroStation {
  id: string;
  label: string;
  x: number;
  y: number;
  year: 2023 | 2024 | 2025 | 2026;
  labelDx: number;
  labelDy: number;
  anchor: 'start' | 'middle' | 'end';
}

export interface MetroStopNote {
  stationId: string;
  en: string;
  fr: string;
}

export interface MetroLine {
  id: string;
  entryId: string;
  nameEn: string;
  nameFr: string;
  year: number;
  color: string;
  dash: string;
  stops: MetroStopNote[];
  /** Hand-tuned 45/90-degree octilinear waypoints [x, y] */
  waypoints: Array<[number, number]>;
}

export const YEAR_ZONES = [
  { year: 2023, x: 40, w: 280 },
  { year: 2024, x: 320, w: 260 },
  { year: 2025, x: 580, w: 360 },
  { year: 2026, x: 940, w: 340 },
] as const;

export const METRO_STATIONS: MetroStation[] = [
  // 2023 zone
  { id: 'latex', label: 'LaTeX', x: 130, y: 170, year: 2023, labelDx: 0, labelDy: -20, anchor: 'middle' },
  { id: 'cpp', label: 'C++', x: 210, y: 310, year: 2023, labelDx: -18, labelDy: -18, anchor: 'end' },
  { id: 'git-linux', label: 'Git & Linux', x: 240, y: 470, year: 2023, labelDx: 0, labelDy: 26, anchor: 'middle' },

  // 2024 zone
  { id: 'riscv', label: 'RISC-V', x: 370, y: 170, year: 2024, labelDx: 0, labelDy: -20, anchor: 'middle' },
  { id: 'html-css', label: 'HTML / CSS', x: 400, y: 470, year: 2024, labelDx: 0, labelDy: 26, anchor: 'middle' },
  { id: 'javascript', label: 'JavaScript', x: 500, y: 380, year: 2024, labelDx: -16, labelDy: -16, anchor: 'end' },
  { id: 'tailwind', label: 'Tailwind CSS', x: 500, y: 550, year: 2024, labelDx: 0, labelDy: 26, anchor: 'middle' },

  // 2025 zone
  { id: 'kotlin', label: 'Kotlin', x: 640, y: 120, year: 2025, labelDx: 0, labelDy: -20, anchor: 'middle' },
  { id: 'flutter', label: 'Flutter', x: 690, y: 220, year: 2025, labelDx: -20, labelDy: -16, anchor: 'end' },
  { id: 'dart', label: 'Dart', x: 800, y: 150, year: 2025, labelDx: 0, labelDy: -22, anchor: 'middle' },
  { id: 'provider', label: 'Provider', x: 810, y: 290, year: 2025, labelDx: 0, labelDy: 26, anchor: 'middle' },
  { id: 'firebase', label: 'Firebase', x: 900, y: 290, year: 2025, labelDx: 16, labelDy: 24, anchor: 'start' },
  { id: 'python', label: 'Python', x: 750, y: 430, year: 2025, labelDx: 0, labelDy: 28, anchor: 'middle' },

  // 2026 zone
  { id: 'mlkit', label: 'Google ML Kit', x: 1030, y: 150, year: 2026, labelDx: 0, labelDy: -20, anchor: 'middle' },
  { id: 'onnx-cv', label: 'ONNX / ArcFace', x: 1180, y: 220, year: 2026, labelDx: 0, labelDy: -22, anchor: 'middle' },
  { id: 'fastapi', label: 'FastAPI', x: 1040, y: 350, year: 2026, labelDx: 18, labelDy: -18, anchor: 'start' },
  { id: 'csp-ga', label: 'CSP & GA', x: 1040, y: 500, year: 2026, labelDx: 0, labelDy: 26, anchor: 'middle' },
  { id: 'docker', label: 'Docker', x: 1190, y: 430, year: 2026, labelDx: 0, labelDy: 26, anchor: 'middle' },
];

export const METRO_LINES: MetroLine[] = [
  {
    id: 'olympiads',
    entryId: 'naoi-2025',
    nameEn: 'Math & Informatics Olympiads',
    nameFr: 'Olympiades Maths & Info',
    year: 2023,
    color: '#10b981',
    dash: 'none',
    waypoints: [
      [130, 170],
      [210, 250],
      [210, 310],
      [240, 340],
      [240, 470],
    ],
    stops: [
      { stationId: 'latex', en: 'Authored and edited olympiad math problem sets and handouts (IGO, BMO, OFM, ALMO).', fr: 'Rédaction et édition de sujets et polycopiés d’olympiades de mathématiques.' },
      { stationId: 'cpp', en: 'Trained and judged NAOI, AOA, and A2SV contestants in C++ algorithms.', fr: 'Entraînement et jury en algorithmique C++ pour NAOI, AOA et A2SV.' },
      { stationId: 'git-linux', en: 'Managed training problem archives and CLI judging workflows on Linux.', fr: 'Gestion des archives de problèmes et outils CLI sous Linux.' },
    ],
  },
  {
    id: 'jibli-m3ak',
    entryId: 'jibli-m3ak',
    nameEn: 'JibliM3ak',
    nameFr: 'JibliM3ak',
    year: 2024,
    color: '#f59e0b',
    dash: '10 5',
    waypoints: [
      [240, 470],
      [400, 470],
      [500, 380],
      [500, 550],
    ],
    stops: [
      { stationId: 'git-linux', en: 'Coordinated front-end team workflow across 4 contributors.', fr: 'Coordination front-end avec une équipe de 4 développeurs.' },
      { stationId: 'html-css', en: 'Structured responsive layouts for dashboard, trip, and request pages.', fr: 'Structure responsive du tableau de bord et des pages d’annonces.' },
      { stationId: 'javascript', en: 'Implemented searchable/filterable dashboard, trip-announcement, and request flows.', fr: 'Tableau de bord filtrable, annonces de trajets et demandes d’articles.' },
      { stationId: 'tailwind', en: 'Styled core pages with dark mode support.', fr: 'Mise en forme des pages clés avec mode sombre.' },
    ],
  },
  {
    id: 'notibac',
    entryId: 'notibac',
    nameEn: 'NotiBac',
    nameFr: 'NotiBac',
    year: 2025,
    color: '#0ea5e9',
    dash: 'none',
    waypoints: [
      [640, 120],
      [690, 170],
      [690, 220],
      [760, 150],
      [800, 150],
    ],
    stops: [
      { stationId: 'kotlin', en: 'Wrote native WindowManager system overlay and foreground scheduler service.', fr: 'Superposition système WindowManager et service au premier plan en Kotlin.' },
      { stationId: 'flutter', en: 'Built 7-step onboarding, custom lists, frequency, and DND settings.', fr: 'Accueil en 7 étapes, listes personnalisées, fréquence et Ne pas déranger.' },
      { stationId: 'dart', en: 'SharedPreferences bridge read directly by Kotlin when Flutter is closed.', fr: 'Pont SharedPreferences lu directement par Kotlin moteur fermé.' },
    ],
  },
  {
    id: 'afrah',
    entryId: 'afrah',
    nameEn: 'Afrah',
    nameFr: 'Afrah',
    year: 2025,
    color: '#ff5a4e',
    dash: '6 4',
    waypoints: [
      [690, 220],
      [760, 150],
      [800, 150],
      [810, 160],
      [810, 290],
      [900, 290],
    ],
    stops: [
      { stationId: 'flutter', en: 'Modular shell navigation with guest-first browsing in AR (RTL), EN, and FR.', fr: 'Navigation modulaire par shell sans compte en AR (RTL), EN et FR.' },
      { stationId: 'dart', en: 'Typed models and localization with easy_localization.', fr: 'Modèles typés et localisation via easy_localization.' },
      { stationId: 'provider', en: 'State management for wilaya, commune, capacity, price, and date filters.', fr: 'Gestion d’état pour filtres wilaya, commune, capacité, budget et date.' },
      { stationId: 'firebase', en: 'Firebase Auth, Cloud Firestore listings, and Firebase Storage galleries.', fr: 'Firebase Auth, annonces Cloud Firestore et galeries Firebase Storage.' },
    ],
  },
  {
    id: 'exam-scheduler',
    entryId: 'exam-scheduler',
    nameEn: 'ENSIA Exam Scheduler',
    nameFr: 'Planificateur d’examens ENSIA',
    year: 2026,
    color: '#4d45e2',
    dash: 'none',
    waypoints: [
      [500, 380],
      [550, 430],
      [750, 430],
      [830, 350],
      [1040, 350],
      [1040, 500],
    ],
    stops: [
      { stationId: 'javascript', en: 'Vanilla-JS SPA displaying the Master Schedule grid and conflict heatmaps.', fr: 'SPA JavaScript natif affichant l’emploi du temps et les cartes de chaleur.' },
      { stationId: 'python', en: 'Collected 780-student ENSIA dataset and unified 4-solver benchmark.', fr: 'Collecte du jeu de données ENSIA (780 étudiants) et banc d’essai.' },
      { stationId: 'fastapi', en: 'Implemented FastAPI backend streaming live progress via SSE.', fr: 'Backend FastAPI diffusant l’avancement en temps réel via SSE.' },
      { stationId: 'csp-ga', en: 'Built CSP (MRV, forward checking) and Genetic Algorithm solvers (100% coverage).', fr: 'Solveurs CSP (MRV, forward checking) et Algorithme Génétique (100 % couverture).' },
    ],
  },
  {
    id: 'bea-kyc',
    entryId: 'bea-kyc',
    nameEn: 'BEA Digital KYC',
    nameFr: 'BEA Digital KYC',
    year: 2026,
    color: '#9a94ff',
    dash: '14 4 4 4',
    waypoints: [
      [690, 220],
      [760, 150],
      [800, 150],
      [1030, 150],
      [1040, 160],
      [1040, 350],
      [960, 430],
      [750, 430],
      [830, 350],
      [1040, 350],
      [1170, 220],
      [1180, 220],
    ],
    stops: [
      { stationId: 'flutter', en: 'Zero-trust Android capture assistant and AI X-Ray telemetry view.', fr: 'Assistant de capture Android « zero-trust » et vue AI X-Ray.' },
      { stationId: 'dart', en: 'ICAO 9303 MRZ parser with check-digit validation and live-selfie state machine.', fr: 'Analyseur MRZ ICAO 9303 et machine à états pour le selfie en direct.' },
      { stationId: 'mlkit', en: 'On-device face framing and ID-card capture.', fr: 'Cadrage facial et lecture de carte d’identité sur l’appareil.' },
      { stationId: 'fastapi', en: 'CUDA-accelerated 7-stage biometric verification backend.', fr: 'Backend FastAPI accéléré par CUDA en 7 étapes.' },
      { stationId: 'python', en: 'RAM-only image pipeline and AES-256-GCM template encryption.', fr: 'Traitement en RAM uniquement et chiffrement AES-256-GCM.' },
      { stationId: 'onnx-cv', en: 'Active/passive liveness and ArcFace 1:1 + 1:N duplicate detection.', fr: 'Vivacité active/passive et appariement ArcFace 1:1 + 1:N.' },
    ],
  },
];

/** Convert octilinear waypoints into an SVG path with smooth rounded bends. */
export function buildMetroPath(points: Array<[number, number]>, radius = 16): string {
  if (points.length === 0) return '';
  if (points.length === 1) return `M${points[0]![0]},${points[0]![1]}`;

  let d = `M${points[0]![0]},${points[0]![1]}`;
  for (let i = 1; i < points.length - 1; i++) {
    const [px, py] = points[i - 1]!;
    const [cx, cy] = points[i]!;
    const [nx, ny] = points[i + 1]!;

    const v1x = cx - px;
    const v1y = cy - py;
    const l1 = Math.hypot(v1x, v1y) || 1;
    const v2x = nx - cx;
    const v2y = ny - cy;
    const l2 = Math.hypot(v2x, v2y) || 1;

    const r = Math.min(radius, l1 * 0.45, l2 * 0.45);
    const sx = cx - (v1x / l1) * r;
    const sy = cy - (v1y / l1) * r;
    const ex = cx + (v2x / l2) * r;
    const ey = cy + (v2y / l2) * r;

    d += ` L${sx.toFixed(1)},${sy.toFixed(1)} Q${cx},${cy} ${ex.toFixed(1)},${ey.toFixed(1)}`;
  }
  const last = points[points.length - 1]!;
  d += ` L${last[0]},${last[1]}`;
  return d;
}

export function getStationLineCount(stationId: string): number {
  return METRO_LINES.filter((l) => l.stops.some((s) => s.stationId === stationId)).length;
}

export interface RouteResult {
  found: boolean;
  steps: Array<{ stationId: string; viaLineId?: string }>;
}

/** BFS shortest route between two skill stations across connecting project/role lines. */
export function findMetroRoute(fromId: string, toId: string): RouteResult {
  if (!fromId || !toId || fromId === toId) {
    return { found: fromId === toId && Boolean(fromId), steps: fromId ? [{ stationId: fromId }] : [] };
  }

  const adj = new Map<string, Array<{ next: string; lineId: string }>>();
  for (const line of METRO_LINES) {
    for (let i = 0; i < line.stops.length; i++) {
      for (let j = i + 1; j < line.stops.length; j++) {
        const a = line.stops[i]!.stationId;
        const b = line.stops[j]!.stationId;
        if (!adj.has(a)) adj.set(a, []);
        if (!adj.has(b)) adj.set(b, []);
        adj.get(a)!.push({ next: b, lineId: line.id });
        adj.get(b)!.push({ next: a, lineId: line.id });
      }
    }
  }

  const queue: string[] = [fromId];
  const parent = new Map<string, { prev: string; lineId: string } | null>([[fromId, null]]);

  while (queue.length > 0) {
    const cur = queue.shift()!;
    if (cur === toId) break;
    for (const edge of adj.get(cur) ?? []) {
      if (!parent.has(edge.next)) {
        parent.set(edge.next, { prev: cur, lineId: edge.lineId });
        queue.push(edge.next);
      }
    }
  }

  if (!parent.has(toId)) return { found: false, steps: [] };

  const steps: Array<{ stationId: string; viaLineId?: string }> = [];
  let cur: string | null = toId;
  while (cur) {
    const p = parent.get(cur);
    steps.unshift({ stationId: cur, viaLineId: p?.lineId });
    cur = p ? p.prev : null;
  }
  return { found: true, steps };
}

export function getMetroLabel(line: MetroLine, lang: Locale): string {
  return lang === 'fr' ? line.nameFr : line.nameEn;
}
