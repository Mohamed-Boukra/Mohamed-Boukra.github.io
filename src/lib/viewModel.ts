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

export interface CompetitionYearGroup {
  year: string;
  items: ResolvedEntry[];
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
  education: ResolvedEntry[];
  experience: ResolvedEntry[];
  competitions: ResolvedEntry[];
  competitionsByYear: CompetitionYearGroup[];
  competitionRoles: Role[];
  projectsFeatured: ResolvedEntry[];
  projectsCommunity: ResolvedEntry[];
  projectsRepos: ResolvedEntry[];
  skillGroups: SkillGroupView[];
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

export function getViewModel(lang: Locale): PortfolioViewModel {
  const ui = getUi(lang);
  const identity = getIdentity();
  const entries = getResolvedEntries(lang);
  const stats = computeHeroStats();

  const education = entries.filter((e) => e.kind === 'education').sort(sortReverseChrono);
  const experience = entries.filter((e) => e.kind === 'experience').sort(sortReverseChrono);
  const competitions = entries.filter((e) => e.kind === 'competition').sort(sortReverseChrono);

  const yearMap = new Map<string, ResolvedEntry[]>();
  for (const c of competitions) {
    const yr = c.editionYear ? String(c.editionYear) : c.start?.slice(0, 4) ?? (lang === 'fr' ? 'Autres' : 'Other');
    const bucket = yearMap.get(yr) ?? [];
    bucket.push(c);
    yearMap.set(yr, bucket);
  }
  const competitionsByYear: CompetitionYearGroup[] = Array.from(yearMap.entries())
    .sort((a, b) => b[0].localeCompare(a[0]))
    .map(([year, items]) => ({ year, items }));

  const roleSet = new Set<Role>();
  for (const c of competitions) {
    if (c.role) roleSet.add(c.role);
  }
  const competitionRoles = Array.from(roleSet);

  const projectsFeatured = entries.filter((e) => e.kind === 'project' && e.featured);
  const projectsCommunity = entries.filter((e) => e.kind === 'community');
  const projectsRepos = entries.filter((e) => e.kind === 'repo');
  const allProjectAndRepo = [...projectsFeatured, ...projectsRepos];

  const skillGroups = buildSkillGroups(ui, allProjectAndRepo);
  const journeyStages = buildJourneyStages(ui, entries);
  const careerGitLog = buildCareerGitLog(entries, lang);

  return {
    lang,
    ui,
    identity,
    stats,
    education,
    experience,
    competitions,
    competitionsByYear,
    competitionRoles,
    projectsFeatured,
    projectsCommunity,
    projectsRepos,
    skillGroups,
    journeyStages,
    careerGitLog,
  };
}

export function formatEntryDate(entry: ResolvedEntry, lang: Locale): string {
  return formatDateRange(entry.start, entry.end, lang);
}
