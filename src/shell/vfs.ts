import type { Locale, ResolvedEntry, UiStrings } from '../lib/data';
import type { ScoreItem } from '../lib/score';
import { formatDateRange } from '../lib/format';
import { strings } from './strings';

export type TerminalEntry = Pick<
  ResolvedEntry,
  'id' | 'kind' | 'org' | 'role' | 'start' | 'end' | 'tags' | 'links' | 'event' | 'resolvedEvidence'
> & { text: Omit<ResolvedEntry['text'], 'bullets'> & { bullets?: string[] | undefined } };

export interface TerminalPayload {
  lang: Locale;
  identity: {
    name: string;
    handle: string;
    location: string;
    email: string;
    github: string;
    linkedin: string;
    siteUrl: string;
    languagesSpoken: Array<{ name: string; level: string }>;
    skills: Record<'languages' | 'mobileAndBackend' | 'tools' | 'systems' | 'familiar', string[]>;
  };
  stats: { certsCount: number; rolesCount: number; yearsActive: number; editionsServed: number };
  ui: Pick<UiStrings, 'roles' | 'about' | 'sections'> & { labels: Pick<UiStrings['labels'], 'skillGroups'> };
  score: {
    years: Array<{ label: string; at: number }>;
    now: number;
    lanes: Array<{
      label: string;
      items: Array<Pick<ScoreItem, 'short' | 'start' | 'end' | 'shape' | 'open' | 'field'>>;
    }>;
  };
  entries: TerminalEntry[];
  careerGitLog: string[];
}

export interface VfsNode {
  type: 'dir' | 'file';
  name: string;
  content?: string;
  size?: number;
  perms?: string;
  /** Content holds one character per byte. */
  binary?: boolean;
  children?: Map<string, VfsNode>;
}

export const HOME_DIR = '/home/mohamed';

function makeDir(name: string): VfsNode {
  return { type: 'dir', name, perms: 'drwxr-xr-x', size: 4096, children: new Map() };
}

function makeFile(name: string, content: string, perms = '-rw-r--r--'): VfsNode {
  return { type: 'file', name, perms, size: content.length, content };
}

export function formatEntry(e: TerminalEntry, payload: TerminalPayload): string {
  const t = strings[payload.lang].file;
  const dates = formatDateRange(e.start, e.end, payload.lang);
  const lines = [e.text.title];
  if (e.text.highlight) lines.push(e.text.highlight);
  lines.push('', `${t.org}: ${e.org}`);
  if (dates) lines.push(`${t.dates}: ${dates}`);
  if (e.role) lines.push(`${t.role}: ${payload.ui.roles[e.role]}`);
  if (e.tags?.length) lines.push(`${t.stack}: ${e.tags.join(', ')}`);
  lines.push('', e.text.summary);
  if (e.text.bullets?.length) lines.push('', ...e.text.bullets.map((b) => `- ${b}`));
  if (e.links?.length) lines.push('', ...e.links.map((l) => `${l.label}: ${l.url}`));
  if (e.resolvedEvidence.length) lines.push('', `${t.evidence}: ${e.resolvedEvidence.join(', ')}`);
  return lines.join('\n');
}

/** One dated line per event, oldest first, straight from the data. */
function buildJourneyLog(payload: TerminalPayload): string {
  const seen = new Set<string>();
  return payload.entries
    .filter((e) => e.start && e.kind !== 'community')
    .sort((a, b) => a.start!.localeCompare(b.start!))
    .filter((e) => {
      const key = e.event ?? e.id;
      return !seen.has(key) && seen.add(key);
    })
    .map((e) => `${e.start!.padEnd(7)}  ${e.text.title}`)
    .join('\n');
}

export function buildVirtualFs(payload: TerminalPayload): VfsNode {
  const { identity, ui, entries } = payload;
  const t = strings[payload.lang];
  const dir = (parent: VfsNode, name: string) => {
    const node = makeDir(name);
    parent.children!.set(name, node);
    return node;
  };
  const file = (parent: VfsNode, name: string, content: string, perms?: string) =>
    parent.children!.set(name, makeFile(name, content, perms));

  const root = makeDir('/');
  const home = dir(dir(root, 'home'), 'mohamed');
  file(dir(root, 'etc'), 'motd', t.motd);
  file(dir(dir(root, 'var'), 'log'), 'journey.log', buildJourneyLog(payload));

  file(
    home,
    'about.md',
    [
      identity.name,
      identity.location,
      '',
      ...ui.about.paragraphs.flatMap((p) => [p, '']),
      `${ui.about.languagesLabel}: ${identity.languagesSpoken.map((l) => `${l.name} (${l.level})`).join(', ')}`,
    ].join('\n')
  );
  file(
    home,
    'contact.txt',
    [`E-mail: ${identity.email}`, `GitHub: ${identity.github}`, `LinkedIn: ${identity.linkedin}`, `Web: ${identity.siteUrl}`].join('\n')
  );

  const dirs = {
    projects: dir(home, 'projects'),
    certificates: dir(home, 'certificates'),
    journey: dir(home, 'journey'),
  };
  file(
    home,
    'skills.txt',
    Object.entries(identity.skills)
      .map(([k, v]) => `${t.skills[k as keyof typeof t.skills]}: ${v.join(', ')}`)
      .join('\n')
  );
  file(home, 'head', t.run('./head'), '-rwxr-xr-x');
  file(home, 'exam-scheduler', t.run('./exam-scheduler'), '-rwxr-xr-x');

  for (const e of entries) {
    const target =
      e.kind === 'project' || e.kind === 'community'
        ? dirs.projects
        : e.kind === 'competition'
          ? dirs.certificates
          : dirs.journey;
    file(target, `${e.id.replace(/-ledger$/, '')}.md`, formatEntry(e, payload));
  }
  return root;
}

export function resolvePath(cwd: string, target: string): string {
  const expanded = target === '~' ? HOME_DIR : target.startsWith('~/') ? `${HOME_DIR}/${target.slice(2)}` : target;
  const base = expanded.startsWith('/') ? [] : cwd.split('/').filter(Boolean);
  for (const seg of expanded.split('/')) {
    if (!seg || seg === '.') continue;
    if (seg === '..') base.pop();
    else base.push(seg);
  }
  return `/${base.join('/')}`;
}

export function getNodeAt(root: VfsNode, absPath: string): VfsNode | null {
  if (absPath === '/') return root;
  let cur: VfsNode | undefined = root;
  for (const seg of absPath.split('/').filter(Boolean)) {
    if (!cur || cur.type !== 'dir' || !cur.children) return null;
    cur = cur.children.get(seg);
  }
  return cur ?? null;
}
