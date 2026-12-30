import {
  getResolvedEntries,
  getIdentity,
  getUi,
  computeHeroStats,
  certWebp,
  type Locale,
  type ResolvedEntry,
  type HeroStats,
  type UiStrings,
} from './data';
import { formatDateRange } from './format';
import { sortReverseChrono, buildCareerGitLog } from './career';
import { buildScore, type Score } from './score';
import type { Identity, Role } from '../data/schema';

export interface SkillProof {
  name: string;
  projects: { id: string; title: string }[];
}

export interface SkillGroupView {
  key: 'languages' | 'aiAndBackend' | 'mobileAndWeb' | 'tools';
  label: string;
  items: SkillProof[];
}

export interface CompetitionCertItem {
  role: Role;
  src: string;
  label: string;
}

export interface CompetitionEntryView {
  id: string;
  title: string;
  summary: string;
  roles: Role[];
  certs: CompetitionCertItem[];
}

export interface CompetitionYearGroup {
  year: string;
  items: CompetitionEntryView[];
}

export interface PortfolioViewModel {
  lang: Locale;
  ui: UiStrings;
  identity: Identity;
  stats: HeroStats;
  now: ResolvedEntry[];
  education: ResolvedEntry[];
  experience: ResolvedEntry[];
  competitions: ResolvedEntry[];
  competitionsByYear: CompetitionYearGroup[];
  competitionRoles: Array<{ role: Role; count: number }>;
  projectsFeatured: ResolvedEntry[];
  projectsCommunity: ResolvedEntry[];
  skillGroups: SkillGroupView[];
  score: Score;
  careerGitLog: string[];
}

const PROJECT_TEAM_SIZES: Record<string, number | undefined> = {
  'bea-kyc': 4,
  'exam-scheduler': 6,
  'notibac': 1,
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

function buildCompetitionGroups(entries: ResolvedEntry[], ui: UiStrings): {
  groups: CompetitionYearGroup[];
  roles: Array<{ role: Role; count: number }>;
} {
  const undated = ui.labels.undated;
  const eventLabels: Record<string, string> = ui.labels.events;

  // Entries that belong to the same event become one row with several certified roles.
  const byEvent = new Map<string, ResolvedEntry[]>();
  for (const e of entries.filter((x) => x.kind === 'competition' || x.id === 'aoa-trainer').sort(sortReverseChrono)) {
    const key = e.event ?? e.id;
    byEvent.set(key, [...(byEvent.get(key) ?? []), e]);
  }

  const yearMap = new Map<string, CompetitionEntryView[]>();
  const roleCount = new Map<Role, number>();
  for (const [key, parts] of byEvent) {
    const first = parts[0]!;
    const roles = parts.flatMap((p) => (p.role ? [p.role] : []));
    for (const r of roles) roleCount.set(r, (roleCount.get(r) ?? 0) + 1);
    const view: CompetitionEntryView = {
      id: key,
      title: first.text.title,
      summary: eventLabels[key] ?? first.text.summary,
      roles,
      certs: parts.flatMap((p) =>
        p.resolvedEvidence.map((src) => ({
          role: p.role ?? 'participant',
          src,
          label: parts.length > 1 && p.role ? ui.roles[p.role] : ui.labels.certificate,
        }))
      ),
    };
    const year = first.start?.slice(0, 4) ?? undated;
    yearMap.set(year, [...(yearMap.get(year) ?? []), view]);
  }

  return {
    groups: Array.from(yearMap, ([year, items]) => ({ year, items })).sort((a, b) =>
      a.year === undated ? 1 : b.year === undated ? -1 : b.year.localeCompare(a.year)
    ),
    roles: Array.from(roleCount, ([role, count]) => ({ role, count })).sort((a, b) => b.count - a.count),
  };
}

export interface GalleryItem {
  id: string;
  title: string;
  org: string;
  year: string;
  role: string;
  dates: string;
  summary: string;
  webp: string;
  rawUrl: string;
}

/** Every certificate on record, newest first. */
export function getGalleryItems(lang: Locale): GalleryItem[] {
  const ui = getUi(lang);
  const seen = new Set<string>();
  return getResolvedEntries(lang)
    .filter((e) => e.kind === 'competition' || e.kind === 'project' || e.id === 'aoa-trainer')
    .sort(sortReverseChrono)
    .flatMap((e) =>
      e.resolvedEvidence
        .filter((src) => !seen.has(src) && seen.add(src))
        .map((src) => ({
          id: e.id,
          title: e.kind === 'project' ? 'TechnoCraft 2026' : e.text.title,
          org: e.org,
          year: String(e.editionYear ?? e.start?.slice(0, 4) ?? ''),
          role: ui.roles[e.role ?? 'participant'],
          dates: formatEntryDate(e, lang),
          summary: e.text.summary,
          webp: certWebp(src),
          rawUrl: src,
        }))
    );
}

export function getViewModel(lang: Locale): PortfolioViewModel {
  const ui = getUi(lang);
  const identity = getIdentity();
  const entries = getResolvedEntries(lang);
  const stats = computeHeroStats();

  const education = entries.filter((e) => e.kind === 'education').sort(sortReverseChrono);
  const experience = entries.filter((e) => e.kind === 'experience').sort(sortReverseChrono);
  const competitions = entries.filter((e) => e.kind === 'competition').sort(sortReverseChrono);

  const { groups: competitionsByYear, roles: competitionRoles } = buildCompetitionGroups(entries, ui);

  const projectsFeatured = entries.filter((e) => e.kind === 'project' && e.featured);
  const projectsCommunity = entries.filter((e) => e.kind === 'community');

  const skillGroups = buildSkillGroups(ui, projectsFeatured);
  const score = buildScore(entries, ui, lang);
  const careerGitLog = buildCareerGitLog(entries, lang);

  // Current roles, strictly from open-ended entries
  const now = ['ensia', 'amo-external-relations', 'amo-coach', 'aoi']
    .map((id) => entries.find((e) => e.id === id))
    .filter((e): e is ResolvedEntry => Boolean(e));

  return {
    lang,
    ui,
    identity,
    stats,
    now,
    education,
    experience,
    competitions,
    competitionsByYear,
    competitionRoles,
    projectsFeatured,
    projectsCommunity,
    skillGroups,
    score,
    careerGitLog,
  };
}

export function formatEntryDate(entry: ResolvedEntry, lang: Locale): string {
  return formatDateRange(entry.start, entry.end, lang);
}
