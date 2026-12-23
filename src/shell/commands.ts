import { findNearestCommand, parseCommand, type ParsedCommand } from './parser';
import { getNodeAt, HOME_DIR, resolvePath, type TerminalPayload, type VfsNode } from './vfs';

export const ALLOWED_COMMANDS = [
  'help',
  'ls',
  'cd',
  'pwd',
  'cat',
  'less',
  'tree',
  'file',
  'stat',
  'du',
  'chmod',
  'grep',
  'find',
  'head',
  'tail',
  'wc',
  'sort',
  'uniq',
  'history',
  'man',
  'which',
  'whoami',
  'id',
  'who',
  'finger',
  'uname',
  'date',
  'uptime',
  'free',
  'df',
  'env',
  'alias',
  'kill',
  'journalctl',
  'crontab',
  'fortune',
  'ping',
  'curl',
  'ip',
  'neofetch',
  'git',
  'ps',
  'apt',
  './exam-scheduler',
  './head',
  'systemctl',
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

const HELP_GROUPS: Array<{ group: string; items: Array<[string, string]> }> = [
  {
    group: 'Files',
    items: [
      ['ls [-lah]', 'List directory contents'],
      ['cd [dir]', 'Change working directory'],
      ['pwd', 'Print working directory'],
      ['cat <file>', 'Print file contents'],
      ['less <file>', 'View file contents'],
      ['tree [dir]', 'Display directory tree'],
      ['find [dir]', 'Search files by name'],
      ['file <path>', 'Determine file type'],
      ['stat <path>', 'Display file status'],
      ['du [dir]', 'Estimate file space usage'],
      ['chmod <mode> <f>', 'Change file permissions (read-only fs)'],
    ],
  },
  {
    group: 'Text',
    items: [
      ['grep [-rin] <p>', 'Search text in files'],
      ['head [-n N]', 'Output first N lines'],
      ['tail [-n N|-f]', 'Output last N lines / journey.log'],
      ['wc [file]', 'Count lines, words, bytes'],
      ['sort [file]', 'Sort lines of text'],
      ['uniq [file]', 'Report or omit repeated lines'],
    ],
  },
  {
    group: 'System',
    items: [
      ['whoami / id / who', 'User and session identity'],
      ['finger mohamed', 'Profile summary'],
      ['uname [-a]', 'Kernel and host information'],
      ['date / uptime', 'Current time and olympiad uptime'],
      ['free / df', 'Memory and disk usage'],
      ['ps aux', 'Active roles as processes'],
      ['systemctl status', 'Coaching service status'],
      ['journalctl', 'Recent career journal entries'],
      ['crontab -l', 'Weekly training & contest schedule'],
      ['env / alias / which', 'Environment, aliases, binary paths'],
      ['kill / history / man', 'Process signal, history, manual'],
      ['fortune', 'Random math or engineering aphorism'],
    ],
  },
  {
    group: 'Network',
    items: [
      ['ping <host>', 'Send ICMP echo to portfolio host'],
      ['curl <url>', 'Fetch HTTP headers/body summary'],
      ['ip a', 'Show network interfaces'],
      ['ssh project@<name>', 'Inspect a project server'],
    ],
  },
  {
    group: 'Portfolio',
    items: [
      ['neofetch', 'ASCII portrait & key facts'],
      ['./head', 'Real-time rotating 3D ASCII head (q to quit)'],
      ['./exam-scheduler --demo', 'Run CSP & GA exam solver demo'],
      ['git log --graph --career', 'Two-branch olympiad & study history'],
      ['apt list --installed', 'Installed skills & tools'],
      ['sudo hire mohamed', 'Open contact details'],
      ['theme / lang / cv / open', 'Theme, language, CV PDF, open file'],
      ['clear / exit / logout', 'Clear screen or leave terminal'],
    ],
  },
];

const FORTUNES = [
  'In combinatorics, counting the same set two ways is half the proof.',
  'A solver is only as clean as the constraints you actually wrote down.',
  'From noise to structure: every proof starts as scattered lemmas.',
  'If the base case fails, the induction hypothesis will not save you.',
];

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
  aliases: Map<string, string>;
  setCwd: (next: string) => void;
  setTheme: (theme: 'light' | 'dark') => void;
  getTheme: () => 'light' | 'dark';
  switchLang: (lang: 'en' | 'fr') => void;
  clear: () => void;
  close: () => void;
  copyText: (text: string) => Promise<void>;
  openUrl: (url: string) => void;
  openContact: () => void;
  startHeadAscii?: () => void;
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
    out.push(`${prefix}${isLast ? '└── ' : '├── '}${child.name}${child.type === 'dir' ? '/' : ''}`);
    if (child.type === 'dir') {
      out.push(...buildTreeLines(child, `${prefix}${isLast ? '    ' : '│   '}`));
    }
  });
  return out;
}

function collectFiles(node: VfsNode, basePath: string): Array<{ path: string; content: string; size: number }> {
  if (node.type === 'file') {
    return [{ path: basePath, content: node.content ?? '', size: node.size ?? (node.content?.length ?? 0) }];
  }
  const out: Array<{ path: string; content: string; size: number }> = [];
  for (const child of node.children?.values() ?? []) {
    const childPath = basePath === '/' ? `/${child.name}` : `${basePath}/${child.name}`;
    out.push(...collectFiles(child, childPath));
  }
  return out;
}

function expandGlobs(args: string[], vfs: VfsNode, cwd: string): string[] {
  const dir = getNodeAt(vfs, cwd);
  if (!dir || dir.type !== 'dir' || !dir.children) return args;
  const names = Array.from(dir.children.keys());
  const out: string[] = [];
  for (const a of args) {
    if (a.includes('*')) {
      const re = new RegExp(`^${a.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*')}$`);
      const matches = names.filter((n) => re.test(n));
      out.push(...(matches.length > 0 ? matches : [a]));
    } else {
      out.push(a);
    }
  }
  return out;
}

function humanSize(bytes: number): string {
  if (bytes < 1024) return `${bytes}B`;
  return `${(bytes / 1024).toFixed(1)}K`;
}

async function runSingleCommand(raw: string, ctx: TerminalContext): Promise<CommandResult> {
  const parsed: ParsedCommand = parseCommand(raw);
  const cmd = parsed.cmd;
  const flags = parsed.flags;
  const args = expandGlobs(parsed.args, ctx.vfs, ctx.cwd);
  const { payload, vfs } = ctx;
  const { ui, identity, entries } = payload;

  if (!cmd) return { lines: [] };

  // Handle --help on any command
  if (flags['help']) {
    for (const g of HELP_GROUPS) {
      const found = g.items.find(([k]) => k.startsWith(cmd));
      if (found) return { lines: [`Usage: ${found[0]} — ${found[1]}`] };
    }
    return { lines: [`${cmd}: type 'help' for all commands.`] };
  }

  switch (cmd) {
    case 'help': {
      const lines: string[] = [];
      for (const g of HELP_GROUPS) {
        lines.push(`\x1b[32m${g.group}:\x1b[0m`);
        for (const [name, desc] of g.items) {
          lines.push(`  ${name.padEnd(26)} ${desc}`);
        }
      }
      return { lines };
    }

    case 'pwd':
      return { lines: [ctx.cwd] };

    case 'whoami':
      return { lines: ['guest'] };

    case 'id':
      return { lines: ['uid=1000(guest) gid=1000(visitors) groups=1000(visitors),27(olympiad)'] };

    case 'who':
      return { lines: [`guest    pts/0        ${new Date().toISOString().slice(0, 16).replace('T', ' ')} (mohamedboukra.cv)`] };

    case 'finger':
      return {
        lines: [
          `Login: mohamed                          Name: ${identity.name} (${identity.nameAr})`,
          `Directory: ${HOME_DIR}                  Shell: /bin/bash`,
          `Location: ${identity.location}          Email: ${identity.email}`,
          `Plan: AI Engineering at ENSIA (2024–2029) & Olympiad Coaching (AMO / AOI).`,
        ],
      };

    case 'uname':
      return {
        lines: [flags['a'] ? 'Linux mohamedboukra 6.8.0-ensia #1 SMP x86_64 GNU/Linux' : 'Linux'],
      };

    case 'date':
      return { lines: [new Date().toUTCString()] };

    case 'uptime':
      return {
        lines: [
          ` up ${payload.stats.yearsActive} years (since Feb 2023),  1 user,  load average: 0.42, 0.38, 0.31`,
        ],
      };

    case 'free':
      return {
        lines: [
          '               total        used        free      shared  buff/cache   available',
          'Mem:           16Gi        4.2Gi       8.1Gi       256Mi       3.7Gi        11Gi',
          'Swap:          2.0Gi          0B       2.0Gi',
        ],
      };

    case 'df':
      return {
        lines: [
          'Filesystem      Size  Used Avail Use% Mounted on',
          '/dev/nvme0n1p1   64G   18G   46G  29% /',
          'certsfs          12M   12M     0 100% /home/mohamed/certificates',
        ],
      };

    case 'env':
      return {
        lines: [
          `USER=guest`,
          `HOME=${HOME_DIR}`,
          `PWD=${ctx.cwd}`,
          `LANG=${payload.lang === 'fr' ? 'fr_FR.UTF-8' : 'en_US.UTF-8'}`,
          `SCHOOL=ENSIA`,
          `TERM=xterm-256color`,
        ],
      };

    case 'alias': {
      if (args.length === 0) {
        return {
          lines: Array.from(ctx.aliases.entries()).map(([k, v]) => `alias ${k}='${v}'`),
        };
      }
      for (const a of args) {
        const eq = a.indexOf('=');
        if (eq > 0) ctx.aliases.set(a.slice(0, eq), a.slice(eq + 1));
      }
      return { lines: [] };
    }

    case 'which': {
      if (!args[0]) return { lines: ['which: missing argument'], isError: true };
      const known = ALLOWED_COMMANDS.includes(args[0] as (typeof ALLOWED_COMMANDS)[number]);
      return known
        ? { lines: [`/usr/bin/${args[0]}`] }
        : { lines: [`${args[0]} not found`], isError: true };
    }

    case 'history':
      return { lines: ctx.history.map((h, i) => `${String(i + 1).padStart(4)}  ${h}`) };

    case 'ls': {
      const targetPath = args[0] ? resolvePath(ctx.cwd, args[0]) : ctx.cwd;
      const node = getNodeAt(vfs, targetPath);
      if (!node) return { lines: [`ls: cannot access '${targetPath}': No such file or directory`], isError: true };
      if (node.type === 'file') return { lines: [node.name] };
      const children = Array.from(node.children?.values() ?? []);
      if (flags['l'] || flags['a'] || flags['h']) {
        const fmtSize = (s: number) => (flags['h'] ? humanSize(s).padStart(5) : String(s).padStart(5));
        return {
          lines: [
            `total ${children.length}`,
            ...(flags['a']
              ? [
                  `drwxr-xr-x  guest  ${fmtSize(4096)}  Dec 23 18:00 \x1b[34m.\x1b[0m`,
                  `drwxr-xr-x  guest  ${fmtSize(4096)}  Dec 23 18:00 \x1b[34m..\x1b[0m`,
                ]
              : []),
            ...children.map((n) => {
              const sz = fmtSize(n.size ?? n.content?.length ?? 4096);
              const label = n.type === 'dir' ? `\x1b[34m${n.name}/\x1b[0m` : n.name;
              return `${n.perms ?? '-rw-r--r--'}  guest  ${sz}  Dec 23 18:00 ${label}`;
            }),
          ],
        };
      }
      return {
        lines: [children.map((n) => (n.type === 'dir' ? `\x1b[34m${n.name}/\x1b[0m` : n.name)).join('  ')],
      };
    }

    case 'cd': {
      const target = args[0] ?? HOME_DIR;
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

    case 'file': {
      if (!args[0]) return { lines: ['file: missing operand'], isError: true };
      const target = resolvePath(ctx.cwd, args[0]);
      const node = getNodeAt(vfs, target);
      if (!node) return { lines: [`${target}: cannot open (No such file or directory)`], isError: true };
      return {
        lines: [
          `${node.name}: ${node.type === 'dir' ? 'directory' : 'UTF-8 Unicode text'}`,
        ],
      };
    }

    case 'stat': {
      if (!args[0]) return { lines: ['stat: missing operand'], isError: true };
      const target = resolvePath(ctx.cwd, args[0]);
      const node = getNodeAt(vfs, target);
      if (!node) return { lines: [`stat: cannot statx '${target}': No such file or directory`], isError: true };
      return {
        lines: [
          `  File: ${node.name}`,
          `  Size: ${node.size ?? node.content?.length ?? 4096}\tType: ${node.type}`,
          `Access: (${node.perms ?? '-rw-r--r--'})  Uid: ( 1000/   guest)`,
        ],
      };
    }

    case 'du': {
      const target = args[0] ? resolvePath(ctx.cwd, args[0]) : ctx.cwd;
      const node = getNodeAt(vfs, target);
      if (!node) return { lines: [`du: cannot access '${target}': No such file or directory`], isError: true };
      const files = collectFiles(node, target);
      const total = files.reduce((a, f) => a + f.size, 0);
      return { lines: [`${humanSize(total).padEnd(8)} ${target}`] };
    }

    case 'chmod':
      return { lines: ['chmod: changing permissions: Read-only file system'], isError: true };

    case 'kill':
      return { lines: ['bash: kill: operation not permitted (read-only session)'], isError: true };

    case 'head':
    case 'tail': {
      const n = typeof flags['n'] === 'string' ? Math.max(1, parseInt(flags['n'], 10) || 10) : 10;
      const targetArg = args[0] ?? (cmd === 'tail' && flags['f'] ? '/var/log/journey.log' : undefined);
      if (!targetArg) return { lines: [`${cmd}: missing file operand`], isError: true };
      const target = resolvePath(ctx.cwd, targetArg);
      const node = getNodeAt(vfs, target);
      if (!node || node.type !== 'file') {
        return { lines: [`${cmd}: cannot open '${target}' for reading: No such file`], isError: true };
      }
      const allLines = (node.content ?? '').split('\n');
      return { lines: cmd === 'head' ? allLines.slice(0, n) : allLines.slice(-n) };
    }

    case 'wc': {
      if (!args[0]) return { lines: ['wc: missing file operand'], isError: true };
      const target = resolvePath(ctx.cwd, args[0]);
      const node = getNodeAt(vfs, target);
      if (!node || node.type !== 'file') return { lines: [`wc: ${target}: No such file`], isError: true };
      const txt = node.content ?? '';
      const linesCount = txt.split('\n').length;
      const wordsCount = txt.trim() ? txt.trim().split(/\s+/).length : 0;
      return { lines: [` ${linesCount}  ${wordsCount} ${txt.length} ${node.name}`] };
    }

    case 'sort':
    case 'uniq': {
      if (!args[0]) return { lines: [`${cmd}: missing file operand`], isError: true };
      const target = resolvePath(ctx.cwd, args[0]);
      const node = getNodeAt(vfs, target);
      if (!node || node.type !== 'file') return { lines: [`${cmd}: ${target}: No such file`], isError: true };
      const lines = (node.content ?? '').split('\n');
      return {
        lines: cmd === 'sort' ? [...lines].sort() : Array.from(new Set(lines)),
      };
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
      const re = new RegExp(pattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), flags['i'] ? 'i' : '');
      const matches: string[] = [];
      for (const f of files) {
        f.content.split('\n').forEach((line, idx) => {
          if (re.test(line)) {
            const lineNum = flags['n'] ? `${idx + 1}:` : '';
            matches.push(`\x1b[35m${f.path}\x1b[0m:${lineNum}${line}`);
          }
        });
      }
      return { lines: matches };
    }

    case 'man': {
      const topic = args[0] ?? 'mohamed';
      for (const g of HELP_GROUPS) {
        const found = g.items.find(([k]) => k.startsWith(topic));
        if (found) {
          return {
            lines: [
              `${topic.toUpperCase()}(1)                 User Commands                 ${topic.toUpperCase()}(1)`,
              '',
              'SYNOPSIS',
              `       ${found[0]}`,
              '',
              'DESCRIPTION',
              `       ${found[1]}`,
            ],
          };
        }
      }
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

    case 'journalctl': {
      const logNode = getNodeAt(vfs, '/var/log/journey.log');
      return { lines: (logNode?.content ?? '').split('\n') };
    }

    case 'crontab':
      return {
        lines: [
          '# m h  dom mon dow   command',
          '0 18 * * 5           /usr/bin/a2sv-weekly-contest',
          '0 14 * * 6           /usr/bin/olympiad-coaching --group=amo-aoi',
          '*/15 * * * *         /usr/bin/solve-one-more-lemma',
        ],
      };

    case 'fortune':
      return { lines: [FORTUNES[Math.floor(Math.random() * FORTUNES.length)]!] };

    case 'ping': {
      const host = args[0] ?? 'mohamedboukra.cv';
      return {
        lines: [
          `PING ${host} (185.199.108.153) 56(84) bytes of data.`,
          `64 bytes from ${host}: icmp_seq=1 ttl=57 time=11.4 ms`,
          `64 bytes from ${host}: icmp_seq=2 ttl=57 time=11.2 ms`,
          `--- ${host} ping statistics ---`,
          `2 packets transmitted, 2 received, 0% packet loss`,
        ],
      };
    }

    case 'curl': {
      const url = args[0] ?? identity.siteUrl;
      return {
        lines: [
          `HTTP/2 200`,
          `content-type: text/html; charset=utf-8`,
          `x-owner: ${identity.name}`,
          `location: ${url}`,
        ],
      };
    }

    case 'ip':
      return {
        lines: [
          '1: lo: <LOOPBACK,UP> mtu 65536 state UNKNOWN',
          '    inet 127.0.0.1/8 scope host lo',
          '2: eth0: <BROADCAST,MULTICAST,UP> mtu 1500 state UP',
          '    inet 185.199.108.153/24 scope global eth0',
        ],
      };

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

    case './head':
      if (ctx.startHeadAscii) {
        ctx.startHeadAscii();
        return { lines: [] };
      }
      return { lines: PORTRAIT_ASCII };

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

async function runPipedCommand(raw: string, ctx: TerminalContext): Promise<CommandResult> {
  const segments = raw
    .split('|')
    .map((s) => s.trim())
    .filter(Boolean);
  if (segments.length === 0) return { lines: [] };

  let result = await runSingleCommand(segments[0]!, ctx);
  for (let i = 1; i < segments.length; i++) {
    const p = parseCommand(segments[i]!);
    if (p.cmd === 'grep' && p.args[0]) {
      const re = new RegExp(p.args[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), p.flags['i'] ? 'i' : '');
      result = { lines: result.lines.filter((l) => re.test(l)) };
    } else if (p.cmd === 'head') {
      const n = typeof p.flags['n'] === 'string' ? Math.max(1, parseInt(p.flags['n'], 10) || 10) : 10;
      result = { lines: result.lines.slice(0, n) };
    } else if (p.cmd === 'tail') {
      const n = typeof p.flags['n'] === 'string' ? Math.max(1, parseInt(p.flags['n'], 10) || 10) : 10;
      result = { lines: result.lines.slice(-n) };
    } else if (p.cmd === 'sort') {
      result = { lines: [...result.lines].sort() };
    } else if (p.cmd === 'uniq') {
      result = { lines: Array.from(new Set(result.lines)) };
    } else if (p.cmd === 'wc') {
      const joined = result.lines.join('\n');
      const words = joined.trim() ? joined.trim().split(/\s+/).length : 0;
      result = { lines: [` ${result.lines.length}  ${words} ${joined.length}`] };
    }
  }
  return result;
}

export async function executeCommand(raw: string, ctx: TerminalContext): Promise<CommandResult> {
  const chains = raw.split(/\s*(&&|;)\s*/);
  const allLines: string[] = [];
  let lastError = false;

  for (let i = 0; i < chains.length; i += 2) {
    const part = (chains[i] ?? '').trim();
    const op = chains[i - 1];
    if (op === '&&' && lastError) continue;
    if (!part) continue;

    // Expand aliases
    const firstWord = part.split(/\s+/)[0] ?? '';
    const expanded = ctx.aliases.has(firstWord)
      ? `${ctx.aliases.get(firstWord)} ${part.slice(firstWord.length)}`.trim()
      : part;

    const res = await runPipedCommand(expanded, ctx);
    allLines.push(...res.lines);
    lastError = Boolean(res.isError);
  }

  return { lines: allLines, isError: lastError };
}

export function completeShellInput(value: string): string | null {
  const trimmed = value.trimStart().toLowerCase();
  if (!trimmed || trimmed.includes(' ')) return null;
  const match = ALLOWED_COMMANDS.find((c) => c.startsWith(trimmed));
  return match ?? null;
}
