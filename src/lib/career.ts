import type { Locale, ResolvedEntry, UiStrings } from './data';
import { shortHash } from './format';

export interface SectionMeta {
  id: string;
  key: keyof UiStrings['sections'];
}

export const SECTIONS: SectionMeta[] = [
  { id: 'about', key: 'about' },
  { id: 'journey', key: 'journey' },
  { id: 'competitions', key: 'competitions' },
  { id: 'projects', key: 'projects' },
  { id: 'education', key: 'education' },
  { id: 'skills', key: 'skills' },
  { id: 'beyond-work', key: 'beyondWork' },
  { id: 'contact', key: 'contact' },
];

export function sortReverseChrono(a: ResolvedEntry, b: ResolvedEntry): number {
  const endA = a.end === 'present' ? '9999-99' : (a.end ?? a.start ?? '0000');
  const endB = b.end === 'present' ? '9999-99' : (b.end ?? b.start ?? '0000');
  if (endA !== endB) return endB.localeCompare(endA);
  const startA = a.start ?? '0000';
  const startB = b.start ?? '0000';
  return startB.localeCompare(startA);
}

export function buildCareerGitLog(entries: ResolvedEntry[], lang: Locale): string[] {
  const career = entries
    .filter((e) => e.kind === 'education' || e.kind === 'experience' || e.kind === 'competition')
    .sort(sortReverseChrono);

  const lines: string[] = [];
  for (const e of career) {
    const hash = shortHash(e.id);
    const date = e.start ?? '----';
    let graph: string;
    let branch: string;
    if (e.kind === 'education') {
      graph = '*   ';
      branch = '(main) ';
    } else if (e.kind === 'competition') {
      graph = '| * ';
      branch = '(olympiad) ';
    } else if (e.roles && e.roles.length > 1) {
      graph = '|\\| ';
      branch = '(coaching, olympiad) ';
    } else {
      graph = '| * ';
      branch = '(coaching) ';
    }
    const statusTag = e.status === 'self-reported' ? ` [${lang === 'fr' ? 'déclaré' : 'self-reported'}]` : '';
    lines.push(`${graph}${hash} ${date.padEnd(7)} ${branch}${e.text.title}${statusTag}`);
  }
  return lines;
}
