import {
  getResolvedEntries,
  getIdentity,
  getUi,
  computeHeroStats,
  type Locale,
  type ResolvedEntry,
  type HeroStats,
  type UiStrings,
} from './data';
import { formatDateRange } from './format';
import { SECTIONS, sortReverseChrono, buildCareerGitLog, type SectionMeta } from './career';
import type { Identity, Role } from '../data/schema';

export { SECTIONS, buildCareerGitLog, type SectionMeta };

export interface SkillProof {
  name: string;
  projects: { id: string; title: string }[];
}

export interface SkillGroupView {
  key: 'languages' | 'aiAndBackend' | 'mobileAndWeb' | 'tools';
  label: string;
  items: SkillProof[];
}

export interface SkillNode {
  id: string;
  name: string;
  group: 'languages' | 'aiAndBackend' | 'mobileAndWeb' | 'tools';
  x: number;
  y: number;
  keywords: string[];
  proofs: { id: string; title: string; kind: string; year: number }[];
}

export interface CompetitionCertItem {
  role: Role;
  src: string;
  label: string;
}

export interface CompetitionEntryView {
  id: string;
  title: string;
  org: string;
  summary: string;
  yearLabel: string;
  sortKey: string;
  roles: Role[];
  certs: CompetitionCertItem[];
}

export interface CompetitionYearGroup {
  year: string;
  items: CompetitionEntryView[];
}

export interface JourneyStageView {
  id: string;
  title: string;
  period: string;
  summary: string;
  branch: 'math' | 'informatics' | 'both';
  entries: ResolvedEntry[];
}

export interface PortfolioViewModel {
  lang: Locale;
  ui: UiStrings;
  identity: Identity;
  stats: HeroStats;
  nowLine: string;
  education: ResolvedEntry[];
  experience: ResolvedEntry[];
  competitions: ResolvedEntry[];
  competitionsByYear: CompetitionYearGroup[];
  competitionRoles: Role[];
  projectsFeatured: ResolvedEntry[];
  projectsCommunity: ResolvedEntry[];
  skillGroups: SkillGroupView[];
  skillNodes: SkillNode[];
  journeyStages: JourneyStageView[];
  careerGitLog: string[];
}

const PROJECT_TEAM_SIZES: Record<string, number | undefined> = {
  'bea-kyc': 4,
  'exam-scheduler': 6,
  'notibac': 1,
  'afrah': 4,
  'jibli-m3ak': 4,
};

export function getProjectTeamSize(id: string): number | undefined {
  return PROJECT_TEAM_SIZES[id];
}

function buildSkillGroups(ui: UiStrings, projects: ResolvedEntry[]): SkillGroupView[] {
  const findProof = (keywords: string[]) =>
    projects
      .filter((p) => {
        const hay = `${p.text.title} ${p.text.summary} ${(p.tags ?? []).join(' ')} ${(p.text.bullets ?? [])
          .map((b) => (typeof b === 'string' ? b : b.text))
          .join(' ')}`.toLowerCase();
        return keywords.some((kw) => hay.includes(kw.toLowerCase()));
      })
      .map((p) => ({ id: p.id, title: p.text.title }));

  return [
    {
      key: 'languages',
      label: ui.labels.skillGroups.languages,
      items: [
        { name: 'Python', projects: findProof(['python', 'fastapi']) },
        { name: 'C++', projects: findProof(['c++']) },
        { name: 'Dart', projects: findProof(['dart', 'flutter']) },
        { name: 'JavaScript', projects: findProof(['javascript']) },
        { name: 'Kotlin (Android)', projects: findProof(['kotlin']) },
        { name: 'HTML / CSS', projects: findProof(['html', 'css']) },
        { name: 'RISC-V', projects: [] },
      ],
    },
    {
      key: 'aiAndBackend',
      label: ui.labels.skillGroups.aiAndBackend,
      items: [
        { name: 'FastAPI', projects: findProof(['fastapi']) },
        { name: 'CSP & Genetic Algorithms', projects: findProof(['csp', 'genetic']) },
        { name: 'ONNX / InsightFace / MediaPipe', projects: findProof(['onnx', 'insightface', 'mediapipe']) },
        { name: 'Firebase', projects: findProof(['firebase']) },
        { name: 'Supabase', projects: findProof(['supabase']) },
      ],
    },
    {
      key: 'mobileAndWeb',
      label: ui.labels.skillGroups.mobileAndWeb,
      items: [
        { name: 'Flutter', projects: findProof(['flutter']) },
        { name: 'Provider', projects: findProof(['provider']) },
        { name: 'Google ML Kit', projects: findProof(['ml kit']) },
        { name: 'Tailwind CSS', projects: findProof(['tailwind']) },
      ],
    },
    {
      key: 'tools',
      label: ui.labels.skillGroups.tools,
      items: [
        { name: 'Git & Linux (CLI)', projects: findProof(['linux', 'github']) },
        { name: 'LaTeX', projects: findProof(['tex']) },
        { name: 'Qt', projects: [] },
        { name: 'Docker', projects: [] },
      ],
    },
  ];
}

function buildSkillNodes(entries: ResolvedEntry[]): SkillNode[] {
  const entryYear = (e: ResolvedEntry): number => {
    if (e.editionYear) return e.editionYear;
    const m = /^(\d{4})/.exec(e.start ?? '');
    if (m) return Number(m[1]);
    if (e.id === 'notibac' || e.id === 'afrah' || e.id === 'jibli-m3ak') return 2025;
    return 2024;
  };

  const findProof = (keywords: string[]) =>
    entries
      .filter((p) => {
        if (p.kind !== 'project' && p.kind !== 'experience' && p.kind !== 'competition') return false;
        const hay = `${p.text.title} ${p.text.summary} ${(p.tags ?? []).join(' ')} ${(p.text.bullets ?? [])
          .map((b) => (typeof b === 'string' ? b : b.text))
          .join(' ')}`.toLowerCase();
        return keywords.some((kw) => hay.includes(kw.toLowerCase()));
      })
      .map((p) => ({ id: p.id, title: p.text.title, kind: p.kind, year: entryYear(p) }));

  return [
    { id: 'csp-ga', name: 'CSP & Genetic Algorithms', group: 'aiAndBackend', x: 0.22, y: 0.24, keywords: ['ai', 'search', 'optimization', 'scheduling', 'math', 'algorithm'], proofs: findProof(['csp', 'genetic']) },
    { id: 'onnx-cv', name: 'ONNX / InsightFace / MediaPipe', group: 'aiAndBackend', x: 0.34, y: 0.20, keywords: ['ai', 'vision', 'biometric', 'kyc', 'cuda', 'neural'], proofs: findProof(['onnx', 'insightface', 'mediapipe']) },
    { id: 'python', name: 'Python', group: 'languages', x: 0.28, y: 0.36, keywords: ['ai', 'backend', 'script', 'data', 'solver'], proofs: findProof(['python', 'fastapi']) },
    { id: 'fastapi', name: 'FastAPI', group: 'aiAndBackend', x: 0.40, y: 0.38, keywords: ['backend', 'api', 'server', 'python', 'sse'], proofs: findProof(['fastapi']) },
    { id: 'supabase', name: 'Supabase', group: 'aiAndBackend', x: 0.50, y: 0.33, keywords: ['backend', 'database', 'postgres', 'auth'], proofs: findProof(['supabase']) },
    { id: 'flutter', name: 'Flutter', group: 'mobileAndWeb', x: 0.72, y: 0.28, keywords: ['mobile', 'android', 'ios', 'app', 'ui', 'cross-platform'], proofs: findProof(['flutter']) },
    { id: 'dart', name: 'Dart', group: 'languages', x: 0.82, y: 0.24, keywords: ['mobile', 'flutter', 'app', 'language'], proofs: findProof(['dart', 'flutter']) },
    { id: 'kotlin', name: 'Kotlin (Android)', group: 'languages', x: 0.80, y: 0.42, keywords: ['mobile', 'android', 'native', 'overlay', 'service'], proofs: findProof(['kotlin']) },
    { id: 'provider', name: 'Provider', group: 'mobileAndWeb', x: 0.66, y: 0.44, keywords: ['mobile', 'flutter', 'state', 'app'], proofs: findProof(['provider']) },
    { id: 'mlkit', name: 'Google ML Kit', group: 'mobileAndWeb', x: 0.58, y: 0.26, keywords: ['mobile', 'vision', 'camera', 'ai', 'android'], proofs: findProof(['ml kit']) },
    { id: 'firebase', name: 'Firebase', group: 'aiAndBackend', x: 0.73, y: 0.56, keywords: ['mobile', 'backend', 'auth', 'firestore', 'cloud'], proofs: findProof(['firebase']) },
    { id: 'javascript', name: 'JavaScript', group: 'languages', x: 0.50, y: 0.64, keywords: ['web', 'frontend', 'spa', 'browser'], proofs: findProof(['javascript']) },
    { id: 'html-css', name: 'HTML / CSS', group: 'languages', x: 0.60, y: 0.74, keywords: ['web', 'frontend', 'ui', 'layout'], proofs: findProof(['html', 'css']) },
    { id: 'tailwind', name: 'Tailwind CSS', group: 'mobileAndWeb', x: 0.48, y: 0.78, keywords: ['web', 'frontend', 'css', 'ui'], proofs: findProof(['tailwind']) },
    { id: 'cpp', name: 'C++', group: 'languages', x: 0.20, y: 0.62, keywords: ['c++', 'algorithms', 'olympiad', 'competitive', 'teaching', 'coaching', 'a2sv'], proofs: findProof(['c++', 'olympiad', 'a2sv', 'informatics']) },
    { id: 'latex', name: 'LaTeX', group: 'tools', x: 0.16, y: 0.48, keywords: ['math', 'teaching', 'olympiad', 'writing', 'proofs'], proofs: findProof(['olympiad', 'mathematical']) },
    { id: 'git-linux', name: 'Git & Linux (CLI)', group: 'tools', x: 0.30, y: 0.76, keywords: ['linux', 'cli', 'git', 'systems', 'devops'], proofs: findProof(['linux', 'github']) },
    { id: 'riscv', name: 'RISC-V', group: 'languages', x: 0.14, y: 0.76, keywords: ['systems', 'assembly', 'hardware', 'architecture'], proofs: [] },
    { id: 'docker', name: 'Docker', group: 'tools', x: 0.36, y: 0.54, keywords: ['backend', 'containers', 'devops', 'deployment'], proofs: [] },
  ];
}

function buildJourneyStages(ui: UiStrings, entries: ResolvedEntry[]): JourneyStageView[] {
  const byId = new Map(entries.map((e) => [e.id, e]));
  const pick = (ids: string[]) => ids.map((id) => byId.get(id)).filter((e): e is ResolvedEntry => Boolean(e));

  const defs: Array<{ id: string; branch: 'math' | 'informatics' | 'both'; entryIds: string[] }> = [
    {
      id: 'contestant',
      branch: 'both',
      entryIds: ['igo-2023', 'emc-2023', 'ofm-2024', 'bmo-2024', 'almo-contestant'],
    },
    {
      id: 'trainer-organizer',
      branch: 'both',
      entryIds: ['naoi-2025', 'aoa-trainer', 'almo-2025', 'ofm-2026-observer'],
    },
    {
      id: 'coach',
      branch: 'both',
      entryIds: ['amo-coach', 'aoi', 'a2sv'],
    },
    {
      id: 'external-relations',
      branch: 'math',
      entryIds: ['amo-external-relations'],
    },
  ];

  return ui.journey.stages.map((stage, idx) => {
    const def = defs[idx];
    return {
      id: stage.id,
      title: stage.title,
      period: stage.period,
      summary: stage.summary,
      branch: def?.branch ?? 'both',
      entries: def ? pick(def.entryIds) : [],
    };
  });
}

function buildCompetitionGroups(entries: ResolvedEntry[], lang: Locale, ui: UiStrings): {
  groups: CompetitionYearGroup[];
  roles: Role[];
} {
  const nationalGroup = lang === 'fr' ? 'Olympiade nationale' : 'National olympiad';
  const rawComps = entries
    .filter((e) => e.kind === 'competition' || e.id === 'aoa-trainer')
    .sort(sortReverseChrono);

  const views: CompetitionEntryView[] = [];
  const almoParts = rawComps.filter((c) => c.id.startsWith('almo-2025-') && c.id.endsWith('-ledger'));
  const others = rawComps.filter((c) => !(c.id.startsWith('almo-2025-') && c.id.endsWith('-ledger')));

  if (almoParts.length > 0) {
    const first = almoParts[0]!;
    const roles: Role[] = [];
    const certs: CompetitionCertItem[] = [];
    for (const p of almoParts) {
      if (p.role) {
        roles.push(p.role);
        if (p.resolvedEvidence[0]) {
          certs.push({
            role: p.role,
            src: p.resolvedEvidence[0],
            label: ui.roles[p.role],
          });
        }
      }
    }
    views.push({
      id: 'almo-2025-grouped',
      title: first.text.title,
      org: first.org,
      summary: lang === 'fr'
        ? '21 juin – 8 juillet 2025 · quatre rôles attestés'
        : '21 June – 8 July 2025 · four certified roles',
      yearLabel: '2025',
      sortKey: '2025-07',
      roles,
      certs,
    });
  }

  for (const c of others) {
    const yr = c.editionYear
      ? String(c.editionYear)
      : c.start?.slice(0, 4) ?? nationalGroup;
    const roles: Role[] = c.role ? [c.role] : [];
    const certs: CompetitionCertItem[] = c.resolvedEvidence.map((src) => ({
      role: c.role ?? 'contestant',
      src,
      label: ui.labels.certificate,
    }));
    views.push({
      id: c.id,
      title: c.text.title,
      org: c.org,
      summary: c.text.summary,
      yearLabel: yr,
      sortKey: c.start ?? '0000',
      roles,
      certs,
    });
  }

  const yearMap = new Map<string, CompetitionEntryView[]>();
  for (const v of views) {
    const bucket = yearMap.get(v.yearLabel) ?? [];
    bucket.push(v);
    yearMap.set(v.yearLabel, bucket);
  }

  const groups: CompetitionYearGroup[] = Array.from(yearMap.entries())
    .sort((a, b) => {
      if (a[0] === nationalGroup) return 1;
      if (b[0] === nationalGroup) return -1;
      return b[0].localeCompare(a[0]);
    })
    .map(([year, items]) => ({
      year,
      items: items.sort((a, b) => b.sortKey.localeCompare(a.sortKey)),
    }));

  const roleSet = new Set<Role>();
  for (const v of views) {
    for (const r of v.roles) roleSet.add(r);
  }

  return { groups, roles: Array.from(roleSet) };
}

export function getViewModel(lang: Locale): PortfolioViewModel {
  const ui = getUi(lang);
  const identity = getIdentity();
  const entries = getResolvedEntries(lang);
  const stats = computeHeroStats();

  const education = entries.filter((e) => e.kind === 'education').sort(sortReverseChrono);
  const experience = entries.filter((e) => e.kind === 'experience').sort(sortReverseChrono);
  const competitions = entries.filter((e) => e.kind === 'competition').sort(sortReverseChrono);

  const { groups: competitionsByYear, roles: competitionRoles } = buildCompetitionGroups(entries, lang, ui);

  const projectsFeatured = entries.filter((e) => e.kind === 'project' && e.featured);
  const projectsCommunity = entries.filter((e) => e.kind === 'community');

  const skillGroups = buildSkillGroups(ui, projectsFeatured);
  const skillNodes = buildSkillNodes(entries);
  const journeyStages = buildJourneyStages(ui, entries);
  const careerGitLog = buildCareerGitLog(entries, lang);

  // Build "now" line strictly from current entries
  const nowParts: string[] = [];
  const ensia = entries.find((e) => e.id === 'ensia');
  const extRel = entries.find((e) => e.id === 'amo-external-relations');
  const coach = entries.find((e) => e.id === 'amo-coach');
  if (ensia) nowParts.push(lang === 'fr' ? '3e année IA à ENSIA' : '3rd-year AI at ENSIA');
  if (extRel) nowParts.push(extRel.text.title);
  if (coach) nowParts.push(lang === 'fr' ? 'Entraîneur AMO & AOI' : 'AMO & AOI Coach');
  const nowLine = nowParts.join(' · ');

  return {
    lang,
    ui,
    identity,
    stats,
    nowLine,
    education,
    experience,
    competitions,
    competitionsByYear,
    competitionRoles,
    projectsFeatured,
    projectsCommunity,
    skillGroups,
    skillNodes,
    journeyStages,
    careerGitLog,
  };
}

export function formatEntryDate(entry: ResolvedEntry, lang: Locale): string {
  return formatDateRange(entry.start, entry.end, lang);
}
