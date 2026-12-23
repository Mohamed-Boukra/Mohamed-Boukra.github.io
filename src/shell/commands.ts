import { findNearestCommand, parseCommand, type ParsedCommand } from './parser';
import { getNodeAt, resolvePath, type TerminalPayload, type VfsNode } from './vfs';

export const ALLOWED_COMMANDS = [
  'help',
  'ls',
  'cd',
  'cat',
  'less',
  'tree',
  'grep',
  'find',
  'head',
  'history',
  'man',
  'whoami',
  'uname',
  'neofetch',
  'git',
  'ps',
  'apt',
  './exam-scheduler',
  'systemctl',
  'tail',
  'ssh',
  'sudo',
  'theme',
  'lang',
  'cv',
  'open',
  'clear',
  'exit',
  'logout',
] as const;

export const PORTRAIT_ASCII = [
  '     .:::::::::.     ',
  '   .:::::::::::::.   ',
  '  :::  .-----.  :::  ',
  '  ::  /       \\  ::  ',
  '  :: |  O   O  | ::  ',
  '  :: |    ^    | ::  ',
  '   \\ |  \\___/  | /   ',
  '    \\|_________|/    ',
  '       |     |       ',
];

export interface TerminalContext {
  payload: TerminalPayload;
  vfs: VfsNode;
  cwd: string;
  history: string[];
  setCwd: (next: string) => void;
  setTheme: (theme: 'light' | 'dark') => void;
  getTheme: () => 'light' | 'dark';
  switchLang: (lang: 'en' | 'fr') => void;
  clear: () => void;
  close: () => void;
  copyText: (text: string) => Promise<void>;
  openUrl: (url: string) => void;
  openContact: () => void;
}

export interface CommandResult {
  lines: string[];
  isError?: boolean;
}

function buildTreeLines(node: VfsNode, prefix = ''): string[] {
  if (node.type !== 'dir' || !node.children) return [];
  const entries = Array.from(node.children.values());
  const out: string[] = [];
  entries.forEach((child, idx) => {
    const isLast = idx === entries.length - 1;
    const branch = isLast ? '└── ' : '├── ';
    out.push(`${prefix}${branch}${child.name}${child.type === 'dir' ? '/' : ''}`);
    if (child.type === 'dir') {
      out.push(...buildTreeLines(child, `${prefix}${isLast ? '    ' : '│   '}`));
    }
  });
  return out;
}

function collectFiles(node: VfsNode, basePath: string): Array<{ path: string; content: string }> {
  if (node.type === 'file') {
    return [{ path: basePath, content: node.content ?? '' }];
  }
  const out: Array<{ path: string; content: string }> = [];
  for (const child of node.children?.values() ?? []) {
    const childPath = basePath === '/' ? `/${child.name}` : `${basePath}/${child.name}`;
    out.push(...collectFiles(child, childPath));
  }
  return out;
}

async function runSingleCommand(raw: string, ctx: TerminalContext): Promise<CommandResult> {
  const parsed: ParsedCommand = parseCommand(raw);
  const { cmd, args, flags } = parsed;
  const { payload, vfs } = ctx;
  const { ui, identity, entries } = payload;

  if (!cmd) return { lines: [] };

  switch (cmd) {
    case 'help': {
      return {
        lines: [
          'Shell:   ls [-la], cd, cat, less, tree, grep -r, find, head, history, man, whoami, uname -a, clear, exit',
          'Profile: neofetch, git log --graph --career, ps aux, apt list --installed',
          'Demos:   ./exam-scheduler --demo, systemctl status coaching, tail -f journey.log, ssh project@<name>',
          'Actions: sudo hire mohamed, theme [light|dark], lang [en|fr], cv [--lang en|fr], open <file>',
        ],
      };
    }

    case 'whoami':
      return { lines: ['guest'] };

    case 'uname':
      return {
        lines: [
          flags['a']
            ? 'Linux mohamedboukra 6.8.0-ensia #1 SMP x86_64 GNU/Linux'
            : 'Linux',
        ],
      };

    case 'history':
      return {
        lines: ctx.history.map((h, i) => `${String(i + 1).padStart(4)}  ${h}`),
      };

    case 'ls': {
      const targetPath = args[0] ? resolvePath(ctx.cwd, args[0]) : ctx.cwd;
      const node = getNodeAt(vfs, targetPath);
      if (!node) return { lines: [`ls: ${targetPath}: No such file or directory`], isError: true };
      if (node.type === 'file') return { lines: [node.name] };
      const children = Array.from(node.children?.values() ?? []);
      if (flags['l'] || flags['a']) {
        return {
          lines: [
            `total ${children.length}`,
            ...(flags['a'] ? ['drwxr-xr-x  guest  .', 'drwxr-xr-x  guest  ..'] : []),
            ...children.map((n) =>
              n.type === 'dir'
                ? `drwxr-xr-x  guest  \x1b[34m${n.name}/\x1b[0m`
                : `-rw-r--r--  guest  ${n.name}`
            ),
          ],
        };
      }
      return {
        lines: [
          children
            .map((n) => (n.type === 'dir' ? `\x1b[34m${n.name}/\x1b[0m` : n.name))
            .join('  '),
        ],
      };
    }

    case 'cd': {
      const target = args[0] ?? '/';
      const next = resolvePath(ctx.cwd, target);
      const node = getNodeAt(vfs, next);
      if (!node) return { lines: [`bash: cd: ${next}: No such file or directory`], isError: true };
      if (node.type !== 'dir') return { lines: [`bash: cd: ${next}: Not a directory`], isError: true };
      ctx.setCwd(next);
      return { lines: [] };
    }

    case 'cat':
    case 'less': {
      if (!args[0]) return { lines: [`${cmd}: missing file operand`], isError: true };
      const target = resolvePath(ctx.cwd, args[0]);
      const node = getNodeAt(vfs, target);
      if (!node) return { lines: [`${cmd}: ${target}: No such file or directory`], isError: true };
      if (node.type === 'dir') return { lines: [`${cmd}: ${target}: Is a directory`], isError: true };
      return { lines: (node.content ?? '').split('\n') };
    }

    case 'head': {
      if (!args[0]) return { lines: ['head: missing file operand'], isError: true };
      const target = resolvePath(ctx.cwd, args[0]);
      const node = getNodeAt(vfs, target);
      if (!node || node.type !== 'file') {
        return { lines: [`head: ${target}: No such file`], isError: true };
      }
      const n = typeof flags['n'] === 'string' ? Math.max(1, parseInt(flags['n'], 10) || 10) : 10;
      return { lines: (node.content ?? '').split('\n').slice(0, n) };
    }

    case 'tree': {
      const targetPath = args[0] ? resolvePath(ctx.cwd, args[0]) : ctx.cwd;
      const node = getNodeAt(vfs, targetPath);
      if (!node) return { lines: [`${targetPath}: No such directory`], isError: true };
      return { lines: [targetPath, ...buildTreeLines(node)] };
    }

    case 'find': {
      const targetPath = args[0] ? resolvePath(ctx.cwd, args[0]) : ctx.cwd;
      const node = getNodeAt(vfs, targetPath);
      if (!node) return { lines: [`find: '${targetPath}': No such file or directory`], isError: true };
      const files = collectFiles(node, targetPath);
      const namePat = typeof flags['name'] === 'string' ? flags['name'].replace(/\*/g, '') : '';
      return {
        lines: files
          .map((f) => f.path)
          .filter((p) => !namePat || p.toLowerCase().includes(namePat.toLowerCase())),
      };
    }

    case 'grep': {
      const pattern = args[0];
      if (!pattern) return { lines: ['grep: missing pattern'], isError: true };
      const scope = args[1] ? resolvePath(ctx.cwd, args[1]) : ctx.cwd;
      const node = getNodeAt(vfs, scope);
      if (!node) return { lines: [`grep: ${scope}: No such file or directory`], isError: true };
      const files = collectFiles(node, scope);
      const re = new RegExp(pattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      const matches: string[] = [];
      for (const f of files) {
        for (const line of f.content.split('\n')) {
          if (re.test(line)) matches.push(`\x1b[35m${f.path}\x1b[0m:${line}`);
        }
      }
      return { lines: matches.length ? matches : [] };
    }

    case 'man': {
      const topic = args[0] ?? 'mohamed';
      return {
        lines: [
          `MOHAMED(1)                 User Commands                 MOHAMED(1)`,
          '',
          `NAME`,
          `       ${topic} — ${identity.name} (${identity.nameAr})`,
          '',
          `DESCRIPTION`,
          ...ui.about.paragraphs.map((p) => `       ${p}`),
        ],
      };
    }

    case 'neofetch': {
      const info = [
        `\x1b[32mguest@mohamedboukra\x1b[0m`,
        `-------------------`,
        `Name:     ${identity.name} (${identity.nameAr})`,
        `Location: ${identity.location}`,
        `School:   ENSIA — 3rd year AI Engineering`,
        `Role:     Head of External Relations, AMO`,
        `Certs:    ${payload.stats.certsCount} verified`,
        `Years:    ${payload.stats.yearsActive}+ in olympiads`,
        `Languages:${identity.languagesSpoken.map((l) => ` ${l.name}`).join(',')}`,
      ];
      const maxRows = Math.max(PORTRAIT_ASCII.length, info.length);
      const out: string[] = [];
      for (let i = 0; i < maxRows; i++) {
        const left = (PORTRAIT_ASCII[i] ?? '                     ').padEnd(23);
        const right = info[i] ?? '';
        out.push(`\x1b[34m${left}\x1b[0m  ${right}`);
      }
      return { lines: out };
    }

    case 'git': {
      const career = entries.filter(
        (e) => e.kind === 'education' || e.kind === 'experience' || e.kind === 'competition'
      );
      return {
        lines: career.map((e) => {
          const graph = e.kind === 'education' ? '*   ' : e.kind === 'competition' ? '| * ' : '|\\| ';
          const branch =
            e.kind === 'education' ? '(main)' : e.kind === 'competition' ? '(olympiad)' : '(coaching)';
          return `${graph}\x1b[33m${(e.start ?? '----').padEnd(7)}\x1b[0m \x1b[32m${branch.padEnd(11)}\x1b[0m ${e.text.title}`;
        }),
      };
    }

    case 'ps':
      return {
        lines: [
          'PID   USER     STAT  COMMAND',
          '101   mohamed  R     ensia-ai-engineering --year=3',
          '204   mohamed  S+    amo-external-relations --since=2026-09',
          '312   mohamed  S     math-olympiad-coach --students=100+',
          '418   mohamed  S     informatics-olympiad-coach --students=50+',
        ],
      };

    case 'apt':
      return {
        lines: [
          'Listing... Done',
          ...[
            ...identity.skills.languages,
            ...identity.skills.mobileAndBackend,
            ...identity.skills.tools,
            ...identity.skills.systems,
            ...identity.skills.familiar,
          ].map((s) => `\x1b[32m${s.toLowerCase().replace(/\s+/g, '-')}\x1b[0m/stable,now [installed]`),
        ],
      };

    case './exam-scheduler':
      return {
        lines: [
          '[CSP + GA Solver] Loading ENSIA dataset (780 students, 29 exams, 3 rooms, 10 slots)...',
          '[CSP] MRV + forward checking: 29/29 scheduled, 0 hard-constraint violations (12 ms)',
          '[GA]  PMX crossover + elitism: 29/29 scheduled, 0 conflicts (140 ms)',
          'Status: 100% coverage achieved.',
        ],
      };

    case 'systemctl':
      return {
        lines: [
          '● coaching.service - Algerian Olympiad Coaching (Math & Informatics)',
          '   Loaded: loaded (/etc/systemd/system/coaching.service; enabled)',
          '   Active: \x1b[32mactive (running)\x1b[0m since Feb 2023',
          '   Tasks:  150+ high school students mentored across AMO & AOI',
        ],
      };

    case 'tail':
      return {
        lines: [
          '2023-02 [AMO] Joined Algerian Mathematical Olympiad training team',
          '2023-09 [AOI] Joined Algerian Olympiad in Informatics team',
          '2024-10 [AOI] Appointed Informatics Olympiad Coach',
          '2025-04 [NAOI] Problem Selection Committee & Invigilator',
          '2025-07 [ALMO] Organiser, Corrector, Committee & Coach',
          '2026-09 [AMO] Head of External Relations Department',
        ],
      };

    case 'ssh': {
      const target = (args[0] ?? '').replace(/^project@/, '').toLowerCase();
      const proj = entries.find(
        (e) => e.kind === 'project' && (e.id === target || e.text.title.toLowerCase().includes(target))
      );
      if (!proj) {
        return {
          lines: [
            `ssh: Could not resolve project '${args[0] ?? ''}'. Try: ssh project@notibac | bea-kyc | exam-scheduler | afrah | jibli-m3ak`,
          ],
          isError: true,
        };
      }
      return {
        lines: [
          `Connected to ${proj.id}.mohamedboukra.cv`,
          `Project: ${proj.text.title}`,
          `Summary: ${proj.text.summary}`,
          ...(proj.tags?.length ? [`Stack:   ${proj.tags.join(', ')}`] : []),
          ...(proj.links?.map((l) => `${l.label}: ${l.url}`) ?? []),
        ],
      };
    }

    case 'sudo':
      if (args[0] === 'hire' && args[1] === 'mohamed') {
        ctx.openContact();
        return {
          lines: [
            `[sudo] Opening contact details...`,
            `Email:    ${identity.email}`,
            `GitHub:   ${identity.github}`,
            `LinkedIn: ${identity.linkedin}`,
          ],
        };
      }
      return { lines: [`sudo: permission denied`], isError: true };

    case 'open': {
      if (!args[0]) return { lines: ['open: missing file argument'], isError: true };
      const clean = args[0].replace(/^\/+/, '');
      ctx.openUrl(`/${clean}`);
      return { lines: [`Opening /${clean}...`] };
    }

    case 'cv': {
      const targetLang = flags['lang'] === 'fr' ? 'fr' : flags['lang'] === 'en' ? 'en' : payload.lang;
      ctx.openUrl(`/Mohamed_Boukra_CV_${targetLang}.pdf`);
      return { lines: [ui.terminal.downloadingCv.replace('{lang}', targetLang.toUpperCase())] };
    }

    case 'theme': {
      const arg = (args[0] ?? '').toLowerCase();
      if (arg === 'light' || arg === 'dark') {
        ctx.setTheme(arg);
        return { lines: [ui.terminal.themeChanged.replace('{theme}', arg)] };
      }
      return { lines: [ui.terminal.themeList.replace('{current}', ctx.getTheme())] };
    }

    case 'lang': {
      const arg = (args[0] ?? '').toLowerCase();
      if (arg === 'en' || arg === 'fr') {
        ctx.switchLang(arg);
        return { lines: [ui.terminal.langSwitching.replace('{lang}', arg.toUpperCase())] };
      }
      return { lines: [`Current: ${payload.lang}. Usage: lang <en|fr>`] };
    }

    case 'clear':
      ctx.clear();
      return { lines: [] };

    case 'exit':
    case 'logout':
      ctx.close();
      return { lines: [] };

    default: {
      const nearest = findNearestCommand(cmd, [...ALLOWED_COMMANDS]);
      const hint = nearest ? ` (did you mean '${nearest}'?)` : '';
      return { lines: [`bash: ${cmd}: command not found${hint}`], isError: true };
    }
  }
}

export async function executeCommand(raw: string, ctx: TerminalContext): Promise<CommandResult> {
  const segments = raw
    .split('|')
    .map((s) => s.trim())
    .filter(Boolean);
  if (segments.length === 0) return { lines: [] };

  let result = await runSingleCommand(segments[0]!, ctx);
  for (let i = 1; i < segments.length; i++) {
    const pipeParsed = parseCommand(segments[i]!);
    if (pipeParsed.cmd === 'grep' && pipeParsed.args[0]) {
      const re = new RegExp(pipeParsed.args[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      result = { lines: result.lines.filter((l) => re.test(l)) };
    } else if (pipeParsed.cmd === 'head') {
      const n =
        typeof pipeParsed.flags['n'] === 'string'
          ? Math.max(1, parseInt(pipeParsed.flags['n'], 10) || 10)
          : 10;
      result = { lines: result.lines.slice(0, n) };
    }
  }
  return result;
}

export function completeShellInput(value: string): string | null {
  const trimmed = value.trimStart().toLowerCase();
  if (!trimmed || trimmed.includes(' ')) return null;
  const match = ALLOWED_COMMANDS.find((c) => c.startsWith(trimmed));
  return match ?? null;
}
