import type { Locale, ResolvedEntry, UiStrings } from './data';
import { shortHash } from './format';

export interface SectionMeta {
  id: string;
  key: keyof UiStrings['sections'];
  line: number;
}

export const SECTIONS: SectionMeta[] = [
  { id: 'name', key: 'name', line: 1 },
  { id: 'synopsis', key: 'synopsis', line: 14 },
  { id: 'description', key: 'description', line: 20 },
  { id: 'education', key: 'education', line: 34 },
  { id: 'experience', key: 'experience', line: 48 },
  { id: 'competitions', key: 'competitions', line: 84 },
  { id: 'projects', key: 'projects', line: 118 },
  { id: 'skills', key: 'skills', line: 172 },
  { id: 'interests', key: 'interests', line: 194 },
  { id: 'see-also', key: 'seeAlso', line: 204 },
  { id: 'author', key: 'author', line: 214 },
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
    let graph = '*   ';
    let branch = '';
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
