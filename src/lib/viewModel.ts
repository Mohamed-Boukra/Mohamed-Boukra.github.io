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

export interface PortfolioViewModel {
  lang: Locale;
  ui: UiStrings;
  identity: Identity;
  stats: HeroStats;
  education: ResolvedEntry[];
  experience: ResolvedEntry[];
  competitions: ResolvedEntry[];
  competitionRoles: Role[];
  projectsFeatured: ResolvedEntry[];
  projectsCommunity: ResolvedEntry[];
  projectsRepos: ResolvedEntry[];
  careerGitLog: string[];
}

export function getViewModel(lang: Locale): PortfolioViewModel {
  const ui = getUi(lang);
  const identity = getIdentity();
  const entries = getResolvedEntries(lang);
  const stats = computeHeroStats();

  const education = entries.filter((e) => e.kind === 'education').sort(sortReverseChrono);
  const experience = entries.filter((e) => e.kind === 'experience').sort(sortReverseChrono);
  const competitions = entries.filter((e) => e.kind === 'competition').sort(sortReverseChrono);

  const roleSet = new Set<Role>();
  for (const c of competitions) {
    if (c.role) roleSet.add(c.role);
  }
  const competitionRoles = Array.from(roleSet);

  const projectsFeatured = entries.filter((e) => e.kind === 'project' && e.featured);
  const projectsCommunity = entries.filter((e) => e.kind === 'community');
  const projectsRepos = entries.filter((e) => e.kind === 'repo');
  const careerGitLog = buildCareerGitLog(entries, lang);

  return {
    lang,
    ui,
    identity,
    stats,
    education,
    experience,
    competitions,
    competitionRoles,
    projectsFeatured,
    projectsCommunity,
    projectsRepos,
    careerGitLog,
  };
}

export function formatEntryDate(entry: ResolvedEntry, lang: Locale): string {
  return formatDateRange(entry.start, entry.end, lang);
}
