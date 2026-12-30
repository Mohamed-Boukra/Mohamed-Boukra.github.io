import { findNearestCommand, parseCommand, splitOutsideQuotes, type ParsedCommand } from './parser';
import { formatEntry, getNodeAt, HOME_DIR, resolvePath, type TerminalPayload, type VfsNode } from './vfs';
import { accent, blue, bold, dim, green, link, pad, stripAnsi, width } from './ansi';
import { strings } from './strings';

export interface TerminalContext {
  payload: TerminalPayload;
  vfs: VfsNode;
  cwd: string;
  /** Width of the terminal in characters. */
  cols: number;
  history: string[];
  aliases: Map<string, string>;
  setCwd: (next: string) => void;
  setTheme: (theme: 'light' | 'dark') => void;
  getTheme: () => 'light' | 'dark';
  switchLang: (lang: 'en' | 'fr') => void;
  clear: () => void;
  close: () => void;
  openUrl: (url: string) => void;
  goTo: (sectionId: string) => void;
  startHead: () => void;
}

export interface CommandResult {
  lines: string[];
  isError?: boolean;
  /** Commands worth offering next, as buttons under the prompt. */
  next?: string[];
}

type Strings = (typeof strings)['en'];
interface Run extends ParsedCommand {
  ctx: TerminalContext;
  t: Strings;
  stdin: string[] | null;
}
type Command = (run: Run) => CommandResult;

const ok = (lines: string[] = [], next?: string[]): CommandResult => ({ lines, ...(next ? { next } : {}) });
const fail = (...lines: string[]): CommandResult => ({ lines, isError: true });

/** MB monogram: [ink part, blue part] of each row. */
const LOGO: Array<[string, string]> = [
  ['████▄         ▄████████▄▄', '▀▄▄'],
  ['█████▄       █████████████ ', '██'],
  ['███████     ████▀     ▀████ ', '██'],
  ['████████  ▄████▀ ▄█    ████ ', '██'],
  ['████ ████▄████  ███▄▄▄████ ', '██▀'],
  ['████  ███████  ██████████ ', '██'],
  ['████   ▀███▀   ████▀▀▀████▄', '▀█▄'],
  ['████    ▀█▀    ████    ████ ', '██'],
  ['████           ████   ▄████ ', '██'],
  ['████           ███████████ ', '██'],
  ['████           ████████▀▀', '▄▀▀'],
];
const LOGO_WIDTH = 32;

function findNode(run: Run, target: string): { path: string; node: VfsNode | null } {
  const path = resolvePath(run.ctx.cwd, target);
  return { path, node: getNodeAt(run.ctx.vfs, path) };
}

/** Lines of the file argument, or of the previous command in a pipe. */
function readInput(run: Run, file: string | undefined, usage: string): string[] | CommandResult {
  if (file === undefined) return run.stdin ?? fail(run.t.missing(run.cmd, usage));
  const { node } = findNode(run, file);
  if (!node) return fail(run.t.noFile(run.cmd, file));
  if (node.type === 'dir') return fail(run.t.isDir(run.cmd, file));
  return (node.content ?? '').split('\n');
}

function walk(node: VfsNode, path: string): Array<{ path: string; node: VfsNode }> {
  const own = { path, node };
  if (node.type === 'file') return [own];
  return [own, ...Array.from(node.children?.values() ?? []).flatMap((c) => walk(c, `${path === '/' ? '' : path}/${c.name}`))];
}

const globToRegExp = (glob: string) =>
  new RegExp(`^${glob.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.')}$`, 'i');

const nodeLabel = (n: VfsNode) =>
  n.type === 'dir' ? blue(`${n.name}/`) : n.perms?.includes('x') ? green(n.name) : n.name;

function treeLines(node: VfsNode, prefix = ''): string[] {
  const children = Array.from(node.children?.values() ?? []);
  return children.flatMap((child, i) => {
    const last = i === children.length - 1;
    return [`${prefix}${last ? '└── ' : '├── '}${nodeLabel(child)}`, ...treeLines(child, `${prefix}${last ? '    ' : '│   '}`)];
  });
}

/** Every certificate once, newest first. */
function certificates(payload: TerminalPayload): Array<{ title: string; detail: string; url: string }> {
  const seen = new Set<string>();
  return payload.entries
    .filter((e) => e.kind === 'competition' || e.kind === 'project' || e.id === 'aoa-trainer')
    .sort((a, b) => (b.start ?? '').localeCompare(a.start ?? ''))
    .flatMap((e) =>
      e.resolvedEvidence
        .filter((url) => !seen.has(url) && seen.add(url))
        .map((url) => ({
          title: e.kind === 'project' ? 'TechnoCraft 2026' : e.text.title,
          detail: [e.role ? payload.ui.roles[e.role] : e.text.highlight, e.start?.slice(0, 4)].filter(Boolean).join(', '),
          url,
        }))
    );
}

const projects = (payload: TerminalPayload) => payload.entries.filter((e) => e.kind === 'project');

const HELP: Array<{ group: keyof Strings['groups']; items: Array<[usage: string, key: keyof Strings['help']]> }> = [
  {
    group: 'portfolio',
    items: [
      ['timeline', 'timeline'],
      ['projects', 'projects'],
      ['project <id>', 'project'],
      ['certs', 'certs'],
      ['neofetch', 'neofetch'],
      ['goto <section>', 'goto'],
      ['git log', 'git'],
      ['./exam-scheduler', 'examScheduler'],
      ['puzzle', 'puzzle'],
      ['./head', 'head'],
      ['sudo hire mohamed', 'hire'],
      ['cv [en|fr]', 'cv'],
      ['open <n|name>', 'open'],
    ],
  },
  {
    group: 'files',
    items: [
      ['ls [folder]', 'ls'],
      ['cd <folder>', 'cd'],
      ['cat <file>', 'cat'],
      ['tree [folder]', 'tree'],
      ['find -name "*.md"', 'find'],
    ],
  },
  {
    group: 'text',
    items: [
      ['grep <text> [file]', 'grep'],
      ['head, tail -n 5', 'headTail'],
      ['sort, uniq, wc', 'sort'],
    ],
  },
  {
    group: 'session',
    items: [
      ['ps', 'ps'],
      ['history', 'history'],
      ['theme [light|dark]', 'theme'],
      ['lang [en|fr]', 'lang'],
      ['clear', 'clear'],
      ['exit', 'exit'],
    ],
  },
];

/** Two columns when there is room, otherwise the description goes under the name. */
function table(rows: Array<[string, string]>, cols: number, style = blue): string[] {
  const left = Math.max(...rows.map(([a]) => width(a))) + 2;
  if (cols < left + 44) return rows.flatMap(([a, b]) => [`  ${style(a)}`, `    ${b}`]);
  return rows.map(([a, b]) => `  ${style(pad(a, left))}${b}`);
}

function timeline({ ctx, t }: Run): CommandResult {
  const { lanes, years, now } = ctx.payload.score;
  const names = Math.min(24, Math.max(...lanes.flatMap((l) => l.items.map((i) => width(i.short)))) + 2);
  const size = Math.max(12, Math.min(96, ctx.cols - names - 3));
  const at = (x: number) => Math.min(size - 1, Math.max(0, Math.round(x * size)));
  const shortYears = size < years.length * 6;

  const axis = Array<string>(size).fill(' ');
  for (const y of years) Array.from(shortYears ? y.label.slice(2) : y.label).forEach((ch, i) => (axis[at(y.at) + i] = ch));
  const lines = [' '.repeat(names) + bold(axis.join(''))];

  for (const lane of lanes) {
    lines.push(bold(lane.label));
    for (const item of lane.items) {
      const colour = item.field === 'math' ? blue : item.field === 'info' ? accent : dim;
      const from = at(item.start);
      const to = Math.max(from + 1, at(item.end));
      const mark = item.shape === 'point' ? '●' : (item.shape === 'year' ? '╌' : '━').repeat(to - from);
      const track = Array.from({ length: size }, (_, i) => (years.some((y) => y.at > 0 && at(y.at) === i) ? '·' : ' '));
      const before = track.slice(0, from).join('');
      const after = item.open ? '' : track.slice(from + mark.length).join('');
      lines.push(`${pad(`  ${item.short}`, names)}${dim(before)}${colour(mark)}${dim(after)}`);
    }
  }
  lines.push('', `${blue('━')} ${t.fields.math}  ${accent('━')} ${t.fields.info}`, `${' '.repeat(Math.max(0, names + at(now) - width(t.today)))}${dim(`${t.today} ▲`)}`);
  return ok(lines, ['git log', 'certs', 'goto journey']);
}

const COMMANDS: Record<string, Command> = {
  help: ({ ctx, t }) => {
    const out = HELP.flatMap(({ group, items }) => [
      bold(t.groups[group]),
      ...table(items.map(([usage, key]) => [usage, t.help[key]]), ctx.cols),
      '',
    ]);
    return ok([...out, dim(t.helpFooter)], ['timeline', 'projects', 'certs', './head']);
  },

  timeline,

  projects: ({ ctx }) => {
    const list = projects(ctx.payload);
    return ok(table(list.map((p) => [p.id, p.text.title]), ctx.cols), list.map((p) => `project ${p.id}`));
  },

  project: ({ ctx, t, args }) => {
    const id = (args[0] ?? '').replace(/^project@/, '').toLowerCase();
    const list = projects(ctx.payload);
    const next = list.map((p) => `project ${p.id}`);
    const found = id ? list.find((p) => p.id === id || p.id.startsWith(id)) : undefined;
    if (!found) return { ...fail(id ? t.noProject(id) : t.missing('project', 'project <id>'), ...list.map((p) => `  ${p.id}`)), next };
    const [title = '', ...rest] = formatEntry(found, ctx.payload).split('\n');
    return ok([bold(title), ...rest], next.filter((n) => n !== `project ${found.id}`));
  },

  certs: ({ ctx }) => {
    const list = certificates(ctx.payload);
    return ok(
      list.map((c, i) => `${dim(String(i + 1).padStart(3))}  ${link(c.url, c.title)}  ${c.detail}`),
      ['open 1', 'goto competitions', 'timeline']
    );
  },

  open: ({ ctx, t, args }) => {
    const target = args[0];
    if (!target) return fail(t.missing('open', 'open <n|github|linkedin|cv>'));
    const { identity, lang } = ctx.payload;
    const byName: Record<string, string> = {
      github: identity.github,
      linkedin: identity.linkedin,
      cv: `/Mohamed_Boukra_CV_${lang}.pdf`,
    };
    const cert = certificates(ctx.payload)[Number(target) - 1];
    const id = target.split('/').at(-1)!.replace(/\.md$/, '');
    const entry = ctx.payload.entries.find((e) => e.id === id || e.id === `${id}-ledger`);
    const url = byName[target.toLowerCase()] ?? cert?.url ?? entry?.links?.[0]?.url ?? entry?.resolvedEvidence[0];
    if (!url) return fail(t.noCert(target));
    ctx.openUrl(url);
    return ok([t.opening(cert?.title ?? target)]);
  },

  cv: ({ ctx, t, args, flags }) => {
    const wanted = flags['lang'] ?? args[0];
    const lang = wanted === 'fr' || wanted === 'en' ? wanted : ctx.payload.lang;
    ctx.openUrl(`/Mohamed_Boukra_CV_${lang}.pdf`);
    return ok([t.opening(`CV (${lang.toUpperCase()})`)]);
  },

  goto: ({ ctx, t, args }) => {
    const { sections } = ctx.payload.ui;
    const ids = Object.keys(sections) as Array<keyof typeof sections>;
    const id = ids.find((s) => args[0] && s.startsWith(args[0].toLowerCase()));
    if (!id) return { ...ok([`${t.sections}: ${ids.join(', ')}`]), next: ids.map((s) => `goto ${s}`), isError: Boolean(args[0]) };
    ctx.goTo(id);
    return ok([t.going(sections[id])]);
  },

  puzzle: ({ t, args, ctx }) => {
    const p = t.puzzle;
    const what = args[0]?.toLowerCase();
    if (!what) return ok([bold(p.source), '', p.statement, '', dim(p.how)], ['puzzle 12', 'puzzle hint', 'puzzle proof']);
    if (['hint', 'indice'].includes(what)) return ok([p.hint], ['puzzle 12', 'puzzle proof']);
    if (['proof', 'preuve', 'solution', 'answer'].includes(what)) return ok(p.proof, ['puzzle 2026', 'goto competitions']);
    if (!/^\d{1,30}$/.test(what)) return fail(p.how);

    const n = BigInt(what);
    let [a, b] = [21n * n + 4n, 14n * n + 3n];
    const lines = [bold(`n = ${n}:  ${a} / ${b}`), ''];
    while (b > 0n) {
      const rest = a % b;
      lines.push(`  ${a} = ${a / b} × ${b} + ${rest === 1n ? accent('1') : rest}`);
      [a, b] = [b, rest];
    }
    lines.push('', p.result(String(a)));
    const other = String(1 + ((Number(n % 997n) * 31 + 7) % 999));
    return ok(lines, [`puzzle ${other}`, 'puzzle proof', ...(ctx.cols > 60 ? ['puzzle hint'] : [])]);
  },
  neofetch: ({ ctx, t }) => {
    const { identity, stats, entries } = ctx.payload;
    const role = entries.find((e) => e.id === 'amo-external-relations');
    const school = entries.find((e) => e.id === 'ensia');
    const labels = Math.max(...Object.values(t.info).map(width)) + 2;
    const row = (label: string, value: string) => `${blue(pad(label, labels))}${value}`;
    const info = [
      bold(identity.name),
      t.tagline,
      '',
      row(t.info.school, school?.org ?? ''),
      ...(role ? [row(t.info.role, role.text.title), row('', role.org)] : []),
      row(t.info.certs, `${stats.certsCount} ${t.verified}`),
      row(t.info.years, `${stats.yearsActive}+ ${t.years}`),
      row(t.info.langs, identity.languagesSpoken.map((l) => l.name).join(', ')),
      row(t.info.web, link(identity.siteUrl, 'mohamedboukra.cv')),
    ];
    const art = LOGO.map(([ink, mark]) => bold(ink) + blue(mark));
    const next = ['timeline', 'projects', `cat about.md`];
    if (ctx.cols < LOGO_WIDTH + Math.max(...info.map(width))) return ok([...art, '', ...info], next);
    const rows = Math.max(art.length, info.length);
    return ok(Array.from({ length: rows }, (_, i) => `${pad(art[i] ?? '', LOGO_WIDTH)}${info[i] ?? ''}`), next);
  },

  git: ({ ctx, t, args }) => {
    if (args[0] !== 'log') return fail(t.missing('git', 'git log'));
    return ok(ctx.payload.careerGitLog.map((l) => l.replace(/^([*|\\ ]+)(\w{7}) (\S+)/, (_, g: string, h: string, d: string) => `${blue(g)}${dim(h)} ${green(d)}`)));
  },

  './exam-scheduler': ({ ctx }) => {
    const p = ctx.payload.entries.find((e) => e.id === 'exam-scheduler');
    if (!p) return ok();
    return ok([bold(p.text.title), '', ...(p.text.bullets ?? []).map((b) => `- ${b}`)], ['project exam-scheduler', 'goto projects']);
  },

  './head': ({ ctx }) => {
    ctx.startHead();
    return ok();
  },

  sudo: ({ ctx, t, args }) => {
    if (args.join(' ') !== 'hire mohamed') return fail(t.denied);
    const { email, github, linkedin } = ctx.payload.identity;
    ctx.goTo('contact');
    return ok([link(`mailto:${email}`, email), link(github), link(linkedin)], ['open github', 'open linkedin', 'cv']);
  },

  pwd: ({ ctx }) => ok([ctx.cwd]),
  whoami: () => ok(['guest']),
  date: ({ ctx }) =>
    ok([new Date().toLocaleString(ctx.payload.lang === 'fr' ? 'fr-FR' : 'en-GB', { dateStyle: 'full', timeStyle: 'short', timeZone: 'Africa/Algiers' })]),
  uptime: ({ ctx, t }) => ok([t.uptime(ctx.payload.stats.yearsActive)]),
  uname: ({ flags }) => ok([flags['a'] ? 'Linux mohamedboukra 6.8.0-ensia x86_64 GNU/Linux' : 'Linux']),
  fortune: ({ t }) => ok([t.fortunes[Math.floor(Math.random() * t.fortunes.length)]!]),
  echo: ({ raw }) => ok([raw.replace(/^echo\s*/i, '').replace(/(["'])(.*?)\1/g, '$2')]),
  history: ({ ctx }) => ok(ctx.history.map((h, i) => `${dim(String(i + 1).padStart(4))}  ${h}`)),

  finger: ({ ctx, t }) => {
    const { identity } = ctx.payload;
    return ok([bold(identity.name), t.tagline, identity.location, link(`mailto:${identity.email}`, identity.email)]);
  },

  // Open-ended roles, shown as running processes
  ps: ({ ctx }) => {
    const running = ctx.payload.entries.filter((e) => (e.kind === 'education' || e.kind === 'experience') && e.start && (e.end === 'present' || (e.end ?? '') > new Date().toISOString()));
    return ok(['  PID  STARTED  COMMAND', ...running.map((e, i) => `${String(101 + i * 97).padStart(5)}  ${pad(e.start!, 7)}  ${pad(e.id, 24)}${dim(e.text.title)}`)]);
  },

  alias: ({ ctx, args }) => {
    if (args.length === 0) return ok(Array.from(ctx.aliases, ([k, v]) => `alias ${k}='${v}'`));
    for (const a of args) {
      const eq = a.indexOf('=');
      if (eq > 0) ctx.aliases.set(a.slice(0, eq), a.slice(eq + 1));
    }
    return ok();
  },

  which: ({ t, args }) => {
    const name = args[0];
    if (!name) return fail(t.missing('which', 'which <command>'));
    return Object.hasOwn(COMMANDS, name) ? ok([`/usr/bin/${name}`]) : fail(t.unknown(name));
  },

  ls: (run) => {
    const { ctx, args, flags, t } = run;
    const { node } = findNode(run, args[0] ?? '.');
    if (!node) return fail(t.noFile('ls', args[0]!));
    const names = node.type === 'file' ? [node] : Array.from(node.children?.values() ?? []);
    if (flags['l']) {
      return ok(names.map((n) => `${dim(n.perms ?? '')}  ${String(n.type === 'dir' ? n.children!.size : n.size).padStart(5)}  ${nodeLabel(n)}`));
    }
    const labels = [...(flags['a'] ? [blue('.'), blue('..')] : []), ...names.map(nodeLabel)];
    const colWidth = Math.max(0, ...labels.map(width)) + 2;
    const perRow = Math.max(1, Math.floor(ctx.cols / colWidth));
    const rows = Array.from({ length: Math.ceil(labels.length / perRow) }, (_, i) =>
      labels.slice(i * perRow, (i + 1) * perRow).map((l) => pad(l, colWidth)).join('').trimEnd()
    );
    const files = names.filter((n) => n.type === 'file' && !n.perms?.includes('x'));
    const next = [...names.filter((n) => n.type === 'dir').map((n) => `cd ${n.name}`), ...files.slice(0, 4).map((n) => `cat ${n.name}`)];
    return ok(rows, args[0] ? undefined : next);
  },

  cd: (run) => {
    const target = run.args[0] ?? HOME_DIR;
    const { path, node } = findNode(run, target);
    if (!node) return fail(run.t.noFile('cd', target));
    if (node.type !== 'dir') return fail(run.t.notDir(target));
    run.ctx.setCwd(path);
    return ok([], ['ls', 'cd ..']);
  },

  cat: (run) => {
    if (run.args.length < 2) {
      const input = readInput(run, run.args[0], 'cat <file>');
      return Array.isArray(input) ? ok(input) : input;
    }
    const parts = run.args.map((a) => readInput(run, a, 'cat <file>'));
    return { lines: parts.flatMap((p) => (Array.isArray(p) ? p : p.lines)), isError: parts.some((p) => !Array.isArray(p)) };
  },

  tree: (run) => {
    const { path, node } = findNode(run, run.args[0] ?? '.');
    if (!node) return fail(run.t.noFile('tree', run.args[0]!));
    return ok([blue(path), ...treeLines(node)]);
  },

  find: (run) => {
    const start = run.args[0] ?? '.';
    const { node } = findNode(run, start);
    if (!node) return fail(run.t.noFile('find', start));
    const pattern = typeof run.flags['name'] === 'string' ? globToRegExp(run.flags['name']) : null;
    return ok(walk(node, start.replace(/\/$/, '') || '/').filter((f) => !pattern || pattern.test(f.node.name)).map((f) => f.path));
  },

  grep: (run) => {
    const { args, flags, t } = run;
    const [pattern, ...targets] = args;
    if (pattern === undefined) return fail(t.missing('grep', 'grep <text> [file]'));
    const re = new RegExp(pattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), flags['i'] ? 'gi' : 'g');
    const search = (text: string[], prefix = '') =>
      text.flatMap((line, i) => {
        re.lastIndex = 0;
        if (!re.test(line)) return [];
        return [`${prefix}${flags['n'] ? `${green(String(i + 1))}:` : ''}${line.replace(re, (m) => accent(m))}`];
      });
    if (run.stdin && targets.length === 0) return ok(search(run.stdin));
    const lines: string[] = [];
    for (const target of targets.length ? targets : ['.']) {
      const { node } = findNode(run, target);
      if (!node) return fail(t.noFile('grep', target));
      const files = walk(node, target === '.' ? '' : target).filter((f) => f.node.type === 'file');
      for (const f of files) {
        const prefix = node.type === 'dir' || targets.length > 1 ? `${dim(f.path.replace(/^\//, target.startsWith('/') ? '/' : ''))}: ` : '';
        lines.push(...search((f.node.content ?? '').split('\n'), prefix));
      }
    }
    return ok(lines);
  },

  head: (run) => slice(run, (lines, n) => lines.slice(0, n)),
  tail: (run) => slice(run, (lines, n) => lines.slice(-n)),
  sort: (run) => {
    const input = readInput(run, run.args[0], 'sort <file>');
    if (!Array.isArray(input)) return input;
    const sorted = [...input].sort((a, b) => a.localeCompare(b));
    return ok(run.flags['r'] ? sorted.reverse() : sorted);
  },
  uniq: (run) => {
    const input = readInput(run, run.args[0], 'uniq <file>');
    return Array.isArray(input) ? ok(input.filter((l, i) => l !== input[i - 1])) : input;
  },
  wc: (run) => {
    const input = readInput(run, run.args[0], 'wc <file>');
    if (!Array.isArray(input)) return input;
    const text = input.join('\n');
    if (run.flags['l']) return ok([String(input.length)]);
    return ok([`${input.length} ${text.split(/\s+/).filter(Boolean).length} ${text.length}${run.args[0] ? ` ${run.args[0]}` : ''}`]);
  },

  man: ({ t, args }) => {
    const topic = args[0];
    if (!topic) return fail(t.missing('man', 'man <command>'));
    const found = HELP.flatMap((g) => g.items).find(([usage]) => usage.split(/[ ,]+/).includes(topic));
    return found ? ok([bold(found[0]), `  ${t.help[found[1]]}`]) : fail(t.manual(topic));
  },

  theme: ({ ctx, t, args }) => {
    const wanted = args[0] ?? (ctx.getTheme() === 'dark' ? 'light' : 'dark');
    if (wanted !== 'light' && wanted !== 'dark') return fail(t.missing('theme', 'theme light|dark'));
    ctx.setTheme(wanted);
    return ok([t.current(wanted)], [`theme ${wanted === 'dark' ? 'light' : 'dark'}`]);
  },

  lang: ({ ctx, t, args }) => {
    if (args[0] !== 'en' && args[0] !== 'fr') return ok([t.current(ctx.payload.lang)], ['lang en', 'lang fr']);
    ctx.switchLang(args[0]);
    return ok();
  },

  clear: ({ ctx }) => {
    ctx.clear();
    return ok();
  },
  exit: ({ ctx }) => {
    ctx.close();
    return ok();
  },
};

// Same behaviour under the names people try first
Object.assign(COMMANDS, { less: COMMANDS['cat'], ssh: COMMANDS['project'], logout: COMMANDS['exit'], about: COMMANDS['neofetch'], ledger: COMMANDS['certs'] });

export const ALLOWED_COMMANDS: readonly string[] = Object.keys(COMMANDS);

function slice(run: Run, pick: (lines: string[], n: number) => string[]): CommandResult {
  const input = readInput(run, run.args[0], `${run.cmd} -n 5 <file>`);
  if (!Array.isArray(input)) return input;
  const n = Number.parseInt(String(run.flags['n'] ?? '10'), 10);
  return ok(pick(input, Number.isFinite(n) && n > 0 ? n : 10));
}

function expandGlobs(parsed: ParsedCommand, ctx: TerminalContext): string[] {
  if (parsed.cmd === 'grep' || parsed.cmd === 'find') return parsed.args;
  return parsed.args.flatMap((arg) => {
    if (!/[*?]/.test(arg)) return [arg];
    const cut = arg.lastIndexOf('/') + 1;
    const dir = getNodeAt(ctx.vfs, resolvePath(ctx.cwd, arg.slice(0, cut) || '.'));
    const re = globToRegExp(arg.slice(cut));
    const matches = Array.from(dir?.children?.keys() ?? []).filter((n) => re.test(n));
    return matches.length ? matches.map((m) => arg.slice(0, cut) + m) : [arg];
  });
}

function runSingle(text: string, ctx: TerminalContext, stdin: string[] | null): CommandResult {
  const [first = '', ...rest] = text.split(/\s+/);
  const alias = ctx.aliases.get(first);
  const parsed = parseCommand(alias ? [alias, ...rest].join(' ') : text);
  const t = strings[ctx.payload.lang];
  // hasOwn: names such as "constructor" must not reach Object.prototype
  const command = Object.hasOwn(COMMANDS, parsed.cmd) ? COMMANDS[parsed.cmd] : undefined;
  if (!command) {
    const near = findNearestCommand(parsed.cmd, [...ALLOWED_COMMANDS]);
    return { ...fail(`${t.unknown(parsed.cmd)}${near ? ` ${t.nearest(near)}` : ''}`), next: near ? [near, 'help'] : ['help'] };
  }
  if (parsed.flags['help']) return COMMANDS['man']!({ ...parsed, args: [parsed.cmd], ctx, t, stdin });
  return command({ ...parsed, args: expandGlobs(parsed, ctx), ctx, t, stdin });
}

export function executeCommand(raw: string, ctx: TerminalContext): CommandResult {
  const lines: string[] = [];
  let last: CommandResult = ok();
  for (const { text, op } of splitOutsideQuotes(raw, ['&&', ';'])) {
    if (!text || (op === '&&' && last.isError)) continue;
    let stdin: string[] | null = null;
    for (const stage of splitOutsideQuotes(text, ['|'])) {
      if (!stage.text) continue;
      last = runSingle(stage.text, ctx, stdin);
      if (last.isError) break;
      stdin = last.lines.map(stripAnsi);
    }
    lines.push(...last.lines);
  }
  return { ...last, lines };
}

/** Completes the last word: commands first, then sections, projects and paths. */
export function completeInput(line: string, ctx: TerminalContext): { line: string; options: string[] } {
  const start = Math.max(line.lastIndexOf(' '), line.lastIndexOf('|'), line.lastIndexOf(';')) + 1;
  const word = line.slice(start);
  const before = line.slice(0, start);
  const isCommand = before.trim() === '' || /(\||;|&&)\s*$/.test(before);
  const cmd = (/(?:^|[|;&]\s*)([\w./-]+)\s+[^|;&]*$/.exec(before)?.[1] ?? '').toLowerCase();

  let options: string[];
  if (isCommand) options = [...ALLOWED_COMMANDS];
  else if (cmd === 'project' || cmd === 'ssh') options = projects(ctx.payload).map((p) => p.id);
  else if (cmd === 'goto') options = Object.keys(ctx.payload.ui.sections);
  else {
    const cut = word.lastIndexOf('/') + 1;
    const dir = getNodeAt(ctx.vfs, resolvePath(ctx.cwd, word.slice(0, cut) || '.'));
    options = Array.from(dir?.children?.values() ?? [])
      .filter((n) => cmd !== 'cd' || n.type === 'dir')
      .map((n) => `${word.slice(0, cut)}${n.name}${n.type === 'dir' ? '/' : ''}`);
  }

  const matches = options.filter((o) => o.startsWith(word)).sort();
  if (matches.length === 0) return { line, options: [] };
  let common = matches[0]!;
  for (const m of matches) while (!m.startsWith(common)) common = common.slice(0, -1);
  const done = matches.length === 1 && !common.endsWith('/') ? ' ' : '';
  return { line: before + common + done, options: matches.length > 1 && common === word ? matches : [] };
}
