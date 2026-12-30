import type { Locale, ResolvedEntry } from './data';
import { shortHash } from './format';

export function sortReverseChrono(a: ResolvedEntry, b: ResolvedEntry): number {
  const endA = a.end === 'present' ? '9999-99' : (a.end ?? a.start ?? '0000');
  const endB = b.end === 'present' ? '9999-99' : (b.end ?? b.start ?? '0000');
  if (endA !== endB) return endB.localeCompare(endA);
  const startA = a.start ?? '0000';
  const startB = b.start ?? '0000';
  return startB.localeCompare(startA);
}

/** Entries sharing an `event` slug become one group (same event, several certified roles). */
export function groupByEvent(entries: ResolvedEntry[]): ResolvedEntry[][] {
  const groups = new Map<string, ResolvedEntry[]>();
  for (const e of entries) {
    const key = e.event ?? e.id;
    groups.set(key, [...(groups.get(key) ?? []), e]);
  }
  return Array.from(groups.values());
}

/** True when the summary only repeats the organisation name. */
export function repeatsOrg(e: ResolvedEntry): boolean {
  return e.text.summary.replace(/\.$/, '').trim() === e.org.trim();
}

/** `git log --graph` view of the career: main is study, the side branch is the olympiad work. */
export function buildCareerGitLog(entries: ResolvedEntry[], lang: Locale): string[] {
  const career = entries
    .filter((e) => (e.kind === 'education' || e.kind === 'experience' || e.kind === 'competition') && e.start)
    .sort((a, b) => b.start!.localeCompare(a.start!));
  const branch = lang === 'fr' ? '(olympiades) ' : '(olympiad) ';
  return groupByEvent(career).map((parts) => {
    const e = parts[0]!;
    const isMain = e.kind === 'education' || e.role === 'participant';
    return `${isMain ? '*   ' : '| * '}${shortHash(e.id)} ${e.start!.padEnd(7)} ${isMain ? '(main) ' : branch}${e.text.title}`;
  });
}
