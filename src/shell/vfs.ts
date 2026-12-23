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
  size?: number;
  perms?: string;
  children?: Map<string, VfsNode>;
}

export const HOME_DIR = '/home/mohamed';

function makeDir(name: string): VfsNode {
  return { type: 'dir', name, perms: 'drwxr-xr-x', size: 4096, children: new Map() };
}

function makeFile(name: string, content: string, perms = '-rw-r--r--'): VfsNode {
  return { type: 'file', name, perms, size: Buffer.byteLength ? content.length : content.length, content };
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
  const homeParent = makeDir('home');
  const home = makeDir('mohamed');
  const etc = makeDir('etc');
  const varDir = makeDir('var');
  const varLog = makeDir('log');
  const usrDir = makeDir('usr');
  const usrBin = makeDir('bin');

  root.children!.set('home', homeParent);
  homeParent.children!.set('mohamed', home);
  root.children!.set('etc', etc);
  root.children!.set('var', varDir);
  varDir.children!.set('log', varLog);
  root.children!.set('usr', usrDir);
  usrDir.children!.set('bin', usrBin);

  const { identity, ui, entries } = payload;

  etc.children!.set(
    'motd',
    makeFile(
      'motd',
      `Welcome to mohamedboukra.cv (ENSIA · Algiers)\n${ui.about.paragraphs[0]}\nType 'help' for commands, 'exit' to return.\n`
    )
  );

  varLog.children!.set(
    'journey.log',
    makeFile(
      'journey.log',
      [
        '2023-02-01 [AMO] Joined Algerian Mathematical Olympiad training team',
        '2023-09-01 [AOI] Joined Algerian Olympiad in Informatics team',
        '2023-10-20 [IGO] 10th Iranian Geometry Olympiad contestant',
        '2023-12-09 [EMC] 12th European Mathematical Cup contestant',
        '2024-03-23 [OFM] 5th Olympiade Francophone de Mathematiques contestant',
        '2024-09-01 [ENSIA] Started AI Engineering degree (expected June 2029)',
        '2024-10-01 [AOI] Appointed Informatics Olympiad Coach',
        '2025-04-19 [NAOI] Problem-selection committee & invigilator',
        '2025-07-06 [ALMO] Organiser, corrector, committee & coach',
        '2026-01-15 [A2SV] Computer Science Trainee (part-time)',
        '2026-09-01 [AMO] Head of External Relations Department',
        '2026-11-28 [TechnoCraft] 2nd place with BEA Digital KYC',
      ].join('\n')
    )
  );

  for (const binName of ['ls', 'cat', 'grep', 'find', 'head', 'tail', 'wc', 'sort', 'uniq', 'neofetch', 'git', 'ps', 'ssh', 'ping', 'curl']) {
    usrBin.children!.set(binName, makeFile(binName, `#!/bin/sh\n# built-in ${binName}\n`, '-rwxr-xr-x'));
  }

  home.children!.set(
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

  home.children!.set(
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
    projects: makeDir('projects'),
    certificates: makeDir('certificates'),
    journey: makeDir('journey'),
    skills: makeDir('skills'),
  };

  for (const [k, dir] of Object.entries(dirs)) {
    home.children!.set(k, dir);
  }

  dirs.skills.children!.set(
    'stack.txt',
    makeFile(
      'stack.txt',
      [
        `Languages: ${identity.skills.languages.join(', ')}`,
        `Mobile & Backend: ${identity.skills.mobileAndBackend.join(', ')}`,
        `Tools: ${identity.skills.tools.join(', ')}`,
        `Systems: ${identity.skills.systems.join(', ')}`,
        `Familiar: ${identity.skills.familiar.join(', ')}`,
      ].join('\n')
    )
  );

  for (const e of entries) {
    if (e.kind === 'project' || e.kind === 'community') {
      dirs.projects.children!.set(`${e.id}.md`, makeFile(`${e.id}.md`, formatEntryFile(e, ui)));
    } else if (e.kind === 'competition') {
      dirs.certificates.children!.set(`${e.id}.md`, makeFile(`${e.id}.md`, formatEntryFile(e, ui)));
    } else if (e.kind === 'education' || e.kind === 'experience') {
      dirs.journey.children!.set(`${e.id}.md`, makeFile(`${e.id}.md`, formatEntryFile(e, ui)));
    }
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
