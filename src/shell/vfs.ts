import type { Identity, Puzzle, Role } from '../data/schema';
import type { Locale, ResolvedEntry, UiStrings } from '../lib/data';
import { formatDateRange } from '../lib/format';

export interface VfsNode {
  name: string;
  type: 'dir' | 'file';
  hidden?: boolean;
  content?: string;
  openUrl?: string;
  children?: Map<string, VfsNode>;
}

export interface VfsDataInput {
  lang: Locale;
  ui: UiStrings;
  identity: Identity;
  entries: ResolvedEntry[];
  puzzles: Puzzle[];
  phoneDecoded: string;
}

function makeDir(name: string, hidden = false): VfsNode {
  return { name, type: 'dir', hidden, children: new Map() };
}

function makeFile(name: string, content: string, openUrl?: string, hidden = false): VfsNode {
  return { name, type: 'file', hidden, content, openUrl };
}

function formatEntryMd(entry: ResolvedEntry, ui: UiStrings, lang: Locale): string {
  const lines: string[] = [];
  const date = formatDateRange(entry.start, entry.end, lang);
  lines.push(`# ${entry.text.title}`);
  if (entry.org) lines.push(`${entry.org}${entry.location ? ` · ${entry.location}` : ''}`);
  if (date) lines.push(`Date: ${date}`);
  if (entry.role) lines.push(`Role: [${ui.roles[entry.role]}]`);
  if (entry.status === 'self-reported') lines.push(`Status: [${ui.labels.selfReported}]`);
  if (entry.text.highlight) {
    lines.push(
      `Highlight: ${entry.text.highlight}${entry.highlightStatus === 'self-reported' ? ` [${ui.labels.selfReported}]` : ''}`
    );
  }
  lines.push('');
  lines.push(entry.text.summary);
  if (entry.text.bullets?.length) {
    lines.push('');
    for (const b of entry.text.bullets) {
      if (typeof b === 'string') {
        lines.push(`- ${b}`);
      } else {
        const tag = b.status === 'self-reported' ? ` [${ui.labels.selfReported}]` : '';
        lines.push(`- ${b.text}${tag}`);
      }
    }
  }
  if (entry.tags?.length) {
    lines.push('');
    lines.push(`Tags: ${entry.tags.join(', ')}`);
  }
  if (entry.resolvedEvidence.length) {
    lines.push('');
    lines.push(`Certificates: ${entry.resolvedEvidence.join(', ')}`);
  }
  if (entry.links?.length) {
    lines.push('');
    for (const l of entry.links) {
      lines.push(`${l.label}: ${l.url}`);
    }
  }
  return lines.join('\n');
}

export function buildVirtualFs(data: VfsDataInput): VfsNode {
  const { lang, ui, identity, entries, puzzles, phoneDecoded } = data;
  const root = makeDir('~');

  // about.md
  const aboutContent = [
    `# ${ui.hero.tagline}`,
    `${identity.name} (${identity.nameAr}) — ${identity.location[lang]}`,
    '',
    ...ui.description,
  ].join('\n');
  root.children!.set('about.md', makeFile('about.md', aboutContent));

  // education/
  const eduDir = makeDir('education');
  for (const e of entries.filter((x) => x.kind === 'education')) {
    eduDir.children!.set(`${e.id}.md`, makeFile(`${e.id}.md`, formatEntryMd(e, ui, lang)));
  }
  root.children!.set('education', eduDir);

  // experience/
  const expDir = makeDir('experience');
  for (const e of entries.filter((x) => x.kind === 'experience')) {
    expDir.children!.set(`${e.id}.md`, makeFile(`${e.id}.md`, formatEntryMd(e, ui, lang)));
  }
  root.children!.set('experience', expDir);

  // competitions/ grouped by role
  const compDir = makeDir('competitions');
  for (const e of entries.filter((x) => x.kind === 'competition')) {
    const roleName: Role = e.role ?? 'contestant';
    let roleDir = compDir.children!.get(roleName);
    if (!roleDir) {
      roleDir = makeDir(roleName);
      compDir.children!.set(roleName, roleDir);
    }
    roleDir.children!.set(`${e.id}.md`, makeFile(`${e.id}.md`, formatEntryMd(e, ui, lang)));
  }
  root.children!.set('competitions', compDir);

  // projects/
  const projDir = makeDir('projects');
  for (const e of entries.filter((x) => x.kind === 'project' && x.featured)) {
    projDir.children!.set(`${e.id}.md`, makeFile(`${e.id}.md`, formatEntryMd(e, ui, lang)));
  }
  root.children!.set('projects', projDir);

  // skills.md
  const skillsContent = [
    `# ${ui.sections.skills}`,
    `${ui.labels.skillGroups.languages}: ${identity.skills.languages.join(', ')}`,
    `${ui.labels.skillGroups.mobileAndBackend}: ${identity.skills.mobileAndBackend.join(', ')}`,
    `${ui.labels.skillGroups.tools}: ${identity.skills.tools.join(', ')}`,
    `${ui.labels.skillGroups.systems}: ${identity.skills.systems.join(', ')}`,
    `${ui.labels.skillGroups.familiar}: ${identity.skills.familiar.join(', ')}`,
  ].join('\n');
  root.children!.set('skills.md', makeFile('skills.md', skillsContent));

  // interests.md
  const interestsContent = [`# ${ui.sections.interests}`, ...identity.interests[lang].map((i) => `- ${i}`)].join('\n');
  root.children!.set('interests.md', makeFile('interests.md', interestsContent));

  // contact.txt
  const contactContent = [
    `${identity.name} (${identity.nameAr})`,
    `${ui.labels.locationLabel}: ${identity.location[lang]}`,
    `${ui.labels.emailLabel}: ${identity.email}`,
    `${ui.labels.phoneLabel}: ${phoneDecoded}`,
    `GitHub: ${identity.github}`,
    `LinkedIn: ${identity.linkedin}`,
  ].join('\n');
  root.children!.set('contact.txt', makeFile('contact.txt', contactContent));

  // certs/
  const certsDir = makeDir('certs');
  for (const e of entries) {
    for (const url of e.resolvedEvidence) {
      const fileName = url.replace(/^\/certs\//, '');
      if (!certsDir.children!.has(fileName)) {
        certsDir.children!.set(
          fileName,
          makeFile(fileName, `${e.text.title}\nFile: ${url}\nRun: open ${fileName}`, url)
        );
      }
    }
  }
  root.children!.set('certs', certsDir);

  // puzzles/
  const puzzlesDir = makeDir('puzzles');
  for (const p of puzzles) {
    const loc = p[lang];
    const pName = `puzzle-${p.id}.md`;
    puzzlesDir.children!.set(
      pName,
      makeFile(pName, `# ${loc.title} (source: ${p.source})\n\n${loc.statement}\n\nRun: solve ${p.id}`)
    );
  }
  root.children!.set('puzzles', puzzlesDir);

  // .secrets/
  const secretsDir = makeDir('.secrets', true);
  secretsDir.children!.set('.man-man', makeFile('.man-man', ui.shell.easterEggs.manMan, undefined, true));
  secretsDir.children!.set(
    '.coach-note',
    makeFile(
      '.coach-note',
      lang === 'fr'
        ? 'Note secrète : essayez `solve 1`, `solve 2`, `solve 3`, `neofetch`, `git log --career`, et `geo`.'
        : 'Secret note: try `solve 1`, `solve 2`, `solve 3`, `neofetch`, `git log --career`, and `geo`.',
      undefined,
      true
    )
  );
  root.children!.set('.secrets', secretsDir);

  return root;
}

export function normalizePath(cwd: string, target: string): string[] {
  const base = target.startsWith('~') || target.startsWith('/')
    ? []
    : cwd === '~'
      ? []
      : cwd.replace(/^~\/?/, '').split('/').filter(Boolean);

  const raw = target.replace(/^~\/?/, '').replace(/^\/+/, '');
  const parts = raw.split('/').filter(Boolean);

  for (const part of parts) {
    if (part === '.') continue;
    if (part === '..') {
      base.pop();
    } else {
      base.push(part);
    }
  }
  return base;
}

export function resolveVfsPath(root: VfsNode, cwd: string, target = '.'): { node: VfsNode | null; pathStr: string } {
  if (target === '~' || target === '/') {
    return { node: root, pathStr: '~' };
  }
  const segments = normalizePath(cwd, target);
  let curr: VfsNode = root;
  for (const seg of segments) {
    if (curr.type !== 'dir' || !curr.children) {
      return { node: null, pathStr: `~/${segments.join('/')}` };
    }
    const next = curr.children.get(seg);
    if (!next) {
      return { node: null, pathStr: `~/${segments.join('/')}` };
    }
    curr = next;
  }
  const pathStr = segments.length === 0 ? '~' : `~/${segments.join('/')}`;
  return { node: curr, pathStr };
}

export function listDir(node: VfsNode, showHidden: boolean): VfsNode[] {
  if (node.type !== 'dir' || !node.children) return [];
  return Array.from(node.children.values())
    .filter((child) => showHidden || !child.hidden)
    .sort((a, b) => {
      if (a.type !== b.type) return a.type === 'dir' ? -1 : 1;
      return a.name.localeCompare(b.name);
    });
}

export function renderTree(node: VfsNode, prefix = '', showHidden = false): string[] {
  const children = listDir(node, showHidden);
  const lines: string[] = [];
  children.forEach((child, idx) => {
    const isLast = idx === children.length - 1;
    const branch = isLast ? '└── ' : '├── ';
    const label = child.type === 'dir' ? `${child.name}/` : child.name;
    lines.push(`${prefix}${branch}${label}`);
    if (child.type === 'dir') {
      const nextPrefix = prefix + (isLast ? '    ' : '│   ');
      lines.push(...renderTree(child, nextPrefix, showHidden));
    }
  });
  return lines;
}
