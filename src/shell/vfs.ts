import type { Locale, ResolvedEntry } from '../lib/data';

export interface TerminalPayload {
  lang: Locale;
  identity: {
    name: string;
    nameAr: string;
    handle: string;
    location: string;
    email: string;
    phoneB64: string;
    phoneLocalB64: string;
    github: string;
    linkedin: string;
    siteUrl: string;
    languagesSpoken: Array<{ name: string; level: string }>;
    skills: {
      languages: string[];
      mobileAndBackend: string[];
      tools: string[];
      systems: string[];
      familiar: string[];
    };
    interests: string[];
  };
  stats: {
    certsCount: number;
    rolesCount: number;
    yearsActive: number;
    editionsServed: number;
  };
  ui: {
    terminal: {
      title: string;
      welcome: string;
      prompt: string;
      inputLabel: string;
      unknownCommand: string;
      unknownNoSuggestion: string;
      missingArg: string;
      notFound: string;
      isDirectory: string;
      notDirectory: string;
      themeChanged: string;
      themeList: string;
      langSwitching: string;
      downloadingCv: string;
      helpHeader: string;
      helpCommands: Record<string, string>;
    };
    labels: {
      selfReported: string;
      skillGroups: Record<string, string>;
    };
    roles: Record<string, string>;
    about: {
      paragraphs: string[];
      languagesLabel: string;
    };
  };
  entries: ResolvedEntry[];
}

export interface VfsNode {
  type: 'dir' | 'file';
  name: string;
  content?: string;
  children?: Map<string, VfsNode>;
}

function makeDir(name: string): VfsNode {
  return { type: 'dir', name, children: new Map() };
}

function makeFile(name: string, content: string): VfsNode {
  return { type: 'file', name, content };
}

function formatEntryFile(e: ResolvedEntry, ui: TerminalPayload['ui']): string {
  const lines: string[] = [e.text.title];
  if (e.org) lines.push(`Org: ${e.org}`);
  if (e.start || e.end) lines.push(`Dates: ${e.start ?? ''}${e.end ? ` – ${e.end}` : ''}`);
  if (e.role) lines.push(`Role: ${ui.roles[e.role] ?? e.role}`);
  if (e.status === 'self-reported') lines.push(`Status: ${ui.labels.selfReported}`);
  if (e.text.summary) lines.push('', e.text.summary);
  if (e.text.bullets?.length) {
    lines.push('');
    for (const b of e.text.bullets) {
      const txt = typeof b === 'string' ? b : b.text;
      lines.push(`- ${txt}`);
    }
  }
  if (e.resolvedEvidence.length) {
    lines.push('', `Evidence: ${e.resolvedEvidence.join(', ')}`);
  }
  return lines.join('\n');
}

export function buildVirtualFs(payload: TerminalPayload): VfsNode {
  const root = makeDir('/');
  const { identity, ui, entries } = payload;

  root.children!.set(
    'about.md',
    makeFile(
      'about.md',
      [
        `${identity.name} (${identity.nameAr})`,
        identity.location,
        '',
        ...ui.about.paragraphs,
        '',
        `${ui.about.languagesLabel}: ${identity.languagesSpoken.map((l) => `${l.name} (${l.level})`).join(', ')}`,
      ].join('\n')
    )
  );

  root.children!.set(
    'skills.md',
    makeFile(
      'skills.md',
      [
        `Languages: ${identity.skills.languages.join(', ')}`,
        `Mobile & Backend: ${identity.skills.mobileAndBackend.join(', ')}`,
        `Tools: ${identity.skills.tools.join(', ')}`,
        `Systems: ${identity.skills.systems.join(', ')}`,
        `Familiar: ${identity.skills.familiar.join(', ')}`,
      ].join('\n')
    )
  );

  root.children!.set(
    'contact.txt',
    makeFile(
      'contact.txt',
      [
        `Email: ${identity.email}`,
        `GitHub: ${identity.github}`,
        `LinkedIn: ${identity.linkedin}`,
        `Site: ${identity.siteUrl}`,
      ].join('\n')
    )
  );

  const dirs = {
    education: makeDir('education'),
    experience: makeDir('experience'),
    competitions: makeDir('competitions'),
    projects: makeDir('projects'),
  };

  for (const [k, dir] of Object.entries(dirs)) {
    root.children!.set(k, dir);
  }

  for (const e of entries) {
    if (e.kind === 'education') {
      dirs.education.children!.set(`${e.id}.md`, makeFile(`${e.id}.md`, formatEntryFile(e, ui)));
    } else if (e.kind === 'experience') {
      dirs.experience.children!.set(`${e.id}.md`, makeFile(`${e.id}.md`, formatEntryFile(e, ui)));
    } else if (e.kind === 'competition') {
      dirs.competitions.children!.set(`${e.id}.md`, makeFile(`${e.id}.md`, formatEntryFile(e, ui)));
    } else if (e.kind === 'project' || e.kind === 'community') {
      dirs.projects.children!.set(`${e.id}.md`, makeFile(`${e.id}.md`, formatEntryFile(e, ui)));
    }
  }

  return root;
}

export function resolvePath(cwd: string, target: string): string {
  const base = target.startsWith('/') ? [] : cwd.split('/').filter(Boolean);
  for (const seg of target.split('/')) {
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
