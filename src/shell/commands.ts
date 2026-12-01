import type { Identity, Puzzle, Role } from '../data/schema';
import type { HeroStats, Locale, ResolvedEntry, UiStrings } from '../lib/data';
import { formatDateRange } from '../lib/format';
import { SECTIONS, buildCareerGitLog } from '../lib/career';
import { findNearestCommand, parseCommand, type ParsedCommand } from './parser';
import { listDir, renderTree, resolveVfsPath, type VfsNode } from './vfs';

export interface OutputToken {
  text: string;
  kind?: 'normal' | 'cmd' | 'ok' | 'warn' | 'err' | 'muted';
  action?: { type: 'run'; command: string } | { type: 'url'; url: string };
}

export type OutputLine = OutputToken[];

export interface ShellState {
  cwd: string;
  history: string[];
  activePuzzleId: number | null;
  hintIndex: number;
  discoveries: Set<string>;
}

export interface ShellActions {
  closeShell: () => void;
  clearOutput: () => void;
  setTheme: (theme: 'paper' | 'ink') => void;
  getTheme: () => 'paper' | 'ink';
  switchLang: (lang: Locale) => void;
  jumpToSection: (id: string) => void;
  openUrl: (url: string) => void;
  copyText: (text: string) => Promise<boolean>;
  openGeo: () => void;
  recordDiscovery: (id: string) => void;
}

export interface ShellContext {
  lang: Locale;
  ui: UiStrings;
  identity: Identity;
  entries: ResolvedEntry[];
  puzzles: Puzzle[];
  stats: HeroStats;
  neofetchArt: string;
  phoneDecoded: string;
  vfsRoot: VfsNode;
  state: ShellState;
  actions: ShellActions;
}

export interface CommandResult {
  lines: OutputLine[];
  clear?: boolean;
}

export interface CommandSpec {
  name: string;
  usage: string;
  flags?: string[];
  run: (parsed: ParsedCommand, ctx: ShellContext) => Promise<CommandResult> | CommandResult;
}

export const DISCOVERY_IDS = [
  'neofetch',
  'git-log',
  'puzzle',
  'geo',
  'theme',
  'secrets',
  'sudo',
  'man-man',
] as const;

function line(text: string, kind: OutputToken['kind'] = 'normal'): OutputLine {
  return [{ text, kind }];
}

function cmdToken(command: string, label?: string): OutputToken {
  return { text: label ?? command, kind: 'cmd', action: { type: 'run', command } };
}

function urlToken(url: string, label?: string): OutputToken {
  return { text: label ?? url, kind: 'cmd', action: { type: 'url', url } };
}

function computeUptime(olympiadStart: string, lang: Locale): string {
  const [yStr, mStr] = olympiadStart.split('-');
  const startY = Number(yStr);
  const startM = Number(mStr);
  const now = new Date();
  let months = (now.getFullYear() - startY) * 12 + (now.getMonth() + 1 - startM);
  if (months < 0) months = 0;
  const years = Math.floor(months / 12);
  const rem = months % 12;
  if (lang === 'fr') {
    return `${years} ans, ${rem} mois`;
  }
  return `${years} yrs, ${rem} mos`;
}

export function createCommandRegistry(): Map<string, CommandSpec> {
  const reg = new Map<string, CommandSpec>();

  const register = (spec: CommandSpec) => {
    reg.set(spec.name, spec);
  };

  register({
    name: 'help',
    usage: 'help [command]',
    run: (parsed, ctx) => {
      if (parsed.args[0]) {
        const target = reg.get(parsed.args[0]);
        if (target) {
          return { lines: [line(`${target.name} — ${ctx.ui.shell.helpCommands[target.name as keyof typeof ctx.ui.shell.helpCommands] ?? ''}`), line(`Usage: ${target.usage}`, 'muted')] };
        }
      }
      const out: OutputLine[] = [line(ctx.ui.shell.helpHeader, 'muted')];
      for (const [name, spec] of reg.entries()) {
        const desc = ctx.ui.shell.helpCommands[name as keyof typeof ctx.ui.shell.helpCommands] ?? '';
        out.push([
          { text: `  ${spec.name.padEnd(14)} `, kind: 'cmd', action: { type: 'run', command: `${spec.name} --help` } },
          { text: desc, kind: 'normal' },
        ]);
      }
      return { lines: out };
    },
  });

  register({
    name: 'pwd',
    usage: 'pwd',
    run: (_p, ctx) => ({ lines: [line(ctx.state.cwd, 'muted')] }),
  });

  register({
    name: 'ls',
    usage: 'ls [-a] [path]',
    flags: ['-a'],
    run: (parsed, ctx) => {
      const showHidden = Boolean(parsed.flags['a']);
      const target = parsed.args[0] ?? '.';
      const { node, pathStr } = resolveVfsPath(ctx.vfsRoot, ctx.state.cwd, target);
      if (!node) {
        return { lines: [line(ctx.ui.shell.notFound.replace('{path}', target), 'err')] };
      }
      if (node.type === 'file') {
        return { lines: [line(node.name, 'normal')] };
      }
      if (showHidden && (pathStr === '~' || pathStr.includes('.secrets'))) {
        ctx.actions.recordDiscovery('secrets');
      }
      const items = listDir(node, showHidden);
      if (items.length === 0) return { lines: [line('(empty)', 'muted')] };

      const out: OutputLine[] = [];
      for (const item of items) {
        const display = item.type === 'dir' ? `${item.name}/` : item.name;
        const nextPath = pathStr === '~' ? `~/${item.name}` : `${pathStr}/${item.name}`;
        const runCmd = item.type === 'dir' ? `ls ${nextPath}` : `cat ${nextPath}`;
        out.push([cmdToken(runCmd, display)]);
      }
      return { lines: out };
    },
  });

  register({
    name: 'cd',
    usage: 'cd [path]',
    run: (parsed, ctx) => {
      const target = parsed.args[0] ?? '~';
      const { node, pathStr } = resolveVfsPath(ctx.vfsRoot, ctx.state.cwd, target);
      if (!node) {
        return { lines: [line(ctx.ui.shell.notFound.replace('{path}', target), 'err')] };
      }
      if (node.type !== 'dir') {
        return { lines: [line(ctx.ui.shell.notDirectory.replace('{path}', target), 'err')] };
      }
      ctx.state.cwd = pathStr;
      if (pathStr.includes('.secrets')) {
        ctx.actions.recordDiscovery('secrets');
      }
      return { lines: [line(ctx.state.cwd, 'muted')] };
    },
  });

  register({
    name: 'cat',
    usage: 'cat <file>',
    run: (parsed, ctx) => {
      const target = parsed.args[0];
      if (!target) {
        return { lines: [line(ctx.ui.shell.missingArg.replace('{usage}', 'cat <file>'), 'warn')] };
      }
      const { node, pathStr } = resolveVfsPath(ctx.vfsRoot, ctx.state.cwd, target);
      if (!node) {
        return { lines: [line(ctx.ui.shell.notFound.replace('{path}', target), 'err')] };
      }
      if (node.type === 'dir') {
        return { lines: [line(ctx.ui.shell.isDirectory.replace('{path}', target), 'err')] };
      }
      if (pathStr.includes('.secrets')) {
        ctx.actions.recordDiscovery('secrets');
      }
      if (pathStr.endsWith('.man-man')) {
        ctx.actions.recordDiscovery('man-man');
      }
      const lines = (node.content ?? '').split('\n').map((l) => line(l));
      if (node.openUrl) {
        lines.push([urlToken(node.openUrl, `-> open ${node.name}`)]);
      }
      return { lines };
    },
  });

  register({
    name: 'tree',
    usage: 'tree [-a] [path]',
    flags: ['-a'],
    run: (parsed, ctx) => {
      const showHidden = Boolean(parsed.flags['a']);
      const target = parsed.args[0] ?? '.';
      const { node, pathStr } = resolveVfsPath(ctx.vfsRoot, ctx.state.cwd, target);
      if (!node) {
        return { lines: [line(ctx.ui.shell.notFound.replace('{path}', target), 'err')] };
      }
      if (showHidden) ctx.actions.recordDiscovery('secrets');
      const treeLines = [pathStr, ...renderTree(node, '', showHidden)];
      return { lines: treeLines.map((l) => line(l)) };
    },
  });

  register({
    name: 'clear',
    usage: 'clear',
    run: (_p, ctx) => {
      ctx.actions.clearOutput();
      return { lines: [], clear: true };
    },
  });

  register({
    name: 'whoami',
    usage: 'whoami',
    run: (_p, ctx) => ({ lines: [line(ctx.ui.shell.easterEggs.whoami, 'normal')] }),
  });

  register({
    name: 'echo',
    usage: 'echo [text...]',
    run: (parsed) => ({ lines: [line(parsed.args.join(' '))] }),
  });

  register({
    name: 'history',
    usage: 'history',
    run: (_p, ctx) => {
      const out = ctx.state.history.map((h, i) => line(`  ${String(i + 1).padStart(3)}  ${h}`, 'muted'));
      return { lines: out.length ? out : [line('(empty)', 'muted')] };
    },
  });

  register({
    name: 'man',
    usage: 'man <section>',
    run: (parsed, ctx) => {
      const target = (parsed.args[0] ?? '').toLowerCase();
      if (!target) {
        return { lines: [line(ctx.ui.shell.missingArg.replace('{usage}', 'man <section>'), 'warn')] };
      }
      if (target === 'man') {
        ctx.actions.recordDiscovery('man-man');
        return { lines: [line(ctx.ui.shell.easterEggs.manMan, 'ok')] };
      }
      const sec = SECTIONS.find((s) => s.id === target || ctx.ui.sections[s.key].toLowerCase() === target);
      if (!sec) {
        return { lines: [line(`No manual entry for '${target}'. Sections: ${SECTIONS.map((s) => s.id).join(', ')}`, 'err')] };
      }
      ctx.actions.jumpToSection(sec.id);
      return { lines: [line(`Jumped to ${ctx.ui.sections[sec.key]} (#/${sec.id}).`, 'ok')] };
    },
  });

  register({
    name: 'competitions',
    usage: 'competitions [--role <role>] [--year <yyyy>] [--sort year]',
    flags: ['--role', '--year', '--sort'],
    run: (parsed, ctx) => {
      const roleFilter = typeof parsed.flags['role'] === 'string' ? parsed.flags['role'].toLowerCase() : null;
      const yearFilter = typeof parsed.flags['year'] === 'string' ? parsed.flags['year'] : null;
      const sortYear = parsed.flags['sort'] === 'year';

      let list = ctx.entries.filter((e) => e.kind === 'competition');
      if (roleFilter) {
        list = list.filter((e) => e.role === roleFilter || ctx.ui.roles[e.role as Role]?.toLowerCase() === roleFilter);
      }
      if (yearFilter) {
        list = list.filter((e) => (e.start ?? '').includes(yearFilter) || String(e.editionYear ?? '') === yearFilter);
      }
      if (sortYear) {
        list = [...list].sort((a, b) => (b.editionYear ?? 0) - (a.editionYear ?? 0));
      }
      if (list.length === 0) {
        return { lines: [line('No matching competition entries.', 'muted')] };
      }
      return {
        lines: list.map((e) => {
          const date = formatDateRange(e.start, e.end, ctx.lang) || '—';
          const roleTag = e.role ? `[${ctx.ui.roles[e.role]}]` : '';
          const selfTag = e.status === 'self-reported' ? ` (${ctx.ui.labels.selfReported})` : '';
          const row: OutputLine = [
            { text: `${date.padEnd(18)} ${roleTag.padEnd(14)} ${e.text.title}${selfTag}`, kind: 'normal' },
          ];
          if (e.resolvedEvidence[0]) {
            row.push({ text: '  ', kind: 'normal' });
            row.push(urlToken(e.resolvedEvidence[0], `[${ctx.ui.labels.certificate}]`));
          }
          return row;
        }),
      };
    },
  });

  register({
    name: 'experience',
    usage: 'experience',
    run: (_p, ctx) => {
      const list = ctx.entries.filter((e) => e.kind === 'experience');
      const out: OutputLine[] = [];
      for (const e of list) {
        const date = formatDateRange(e.start, e.end, ctx.lang);
        out.push([{ text: `${e.text.title} — ${e.org} (${date})`, kind: 'cmd' }]);
        out.push(line(`  ${e.text.summary}`, 'normal'));
      }
      return { lines: out };
    },
  });

  register({
    name: 'projects',
    usage: 'projects [--tech <name>]',
    flags: ['--tech'],
    run: (parsed, ctx) => {
      const tech = typeof parsed.flags['tech'] === 'string' ? parsed.flags['tech'].toLowerCase() : null;
      let list = ctx.entries.filter((e) => e.kind === 'project' && e.featured);
      if (tech) {
        list = list.filter((e) => e.tags?.some((t) => t.toLowerCase().includes(tech)));
      }
      if (list.length === 0) {
        return { lines: [line('No matching projects.', 'muted')] };
      }
      const out: OutputLine[] = [];
      for (const p of list) {
        const hi = p.text.highlight ? ` — ${p.text.highlight}` : '';
        out.push([cmdToken(`cat ~/projects/${p.id}.md`, `${p.text.title}${hi}`)]);
        if (p.tags?.length) {
          out.push(line(`  [${p.tags.join(' · ')}]`, 'muted'));
        }
      }
      return { lines: out };
    },
  });

  register({
    name: 'skills',
    usage: 'skills',
    run: (_p, ctx) => {
      const s = ctx.identity.skills;
      const g = ctx.ui.labels.skillGroups;
      return {
        lines: [
          line(`${g.languages}: ${s.languages.join(', ')}`),
          line(`${g.mobileAndBackend}: ${s.mobileAndBackend.join(', ')}`),
          line(`${g.tools}: ${s.tools.join(', ')}`),
          line(`${g.systems}: ${s.systems.join(', ')}`),
          line(`${g.familiar}: ${s.familiar.join(', ')}`, 'muted'),
        ],
      };
    },
  });

  register({
    name: 'contact',
    usage: 'contact [--copy]',
    flags: ['--copy'],
    run: async (parsed, ctx) => {
      if (parsed.flags['copy']) {
        await ctx.actions.copyText(ctx.identity.email);
        return {
          lines: [
            line(ctx.ui.shell.copiedEmail.replace('{email}', ctx.identity.email), 'ok'),
            line(`${ctx.ui.labels.phoneLabel}: ${ctx.phoneDecoded}`, 'normal'),
          ],
        };
      }
      return {
        lines: [
          line(`${ctx.identity.name} (${ctx.identity.nameAr})`),
          line(`${ctx.ui.labels.locationLabel}: ${ctx.identity.location[ctx.lang]}`),
          [{ text: `${ctx.ui.labels.emailLabel}: `, kind: 'normal' }, urlToken(`mailto:${ctx.identity.email}`, ctx.identity.email)],
          line(`${ctx.ui.labels.phoneLabel}: ${ctx.phoneDecoded}`),
          [{ text: 'GitHub: ', kind: 'normal' }, urlToken(ctx.identity.github)],
          [{ text: 'LinkedIn: ', kind: 'normal' }, urlToken(ctx.identity.linkedin)],
        ],
      };
    },
  });

  register({
    name: 'cv',
    usage: 'cv [--download] [--lang en|fr]',
    flags: ['--download', '--lang'],
    run: (parsed, ctx) => {
      const targetLang = parsed.flags['lang'] === 'fr' || parsed.flags['lang'] === 'en' ? parsed.flags['lang'] : ctx.lang;
      const url = `/Mohamed_Boukra_CV_${targetLang}.pdf`;
      if (parsed.flags['download'] || true) {
        ctx.actions.openUrl(url);
      }
      return {
        lines: [
          line(ctx.ui.shell.downloadingCv.replace('{lang}', targetLang.toUpperCase()), 'ok'),
          [urlToken(url, url)],
        ],
      };
    },
  });

  register({
    name: 'open',
    usage: 'open <cert|url>',
    run: (parsed, ctx) => {
      const target = parsed.args[0];
      if (!target) {
        return { lines: [line(ctx.ui.shell.missingArg.replace('{usage}', 'open <cert|url>'), 'warn')] };
      }
      if (/^https?:\/\//i.test(target)) {
        ctx.actions.openUrl(target);
        return { lines: [line(ctx.ui.shell.opening.replace('{target}', target), 'ok')] };
      }
      const candidate = target.startsWith('certs/') ? target : `certs/${target}`;
      const { node } = resolveVfsPath(ctx.vfsRoot, '~', candidate);
      if (node?.openUrl) {
        ctx.actions.openUrl(node.openUrl);
        return { lines: [line(ctx.ui.shell.opening.replace('{target}', node.openUrl), 'ok')] };
      }
      return { lines: [line(ctx.ui.shell.notFound.replace('{path}', target), 'err')] };
    },
  });

  register({
    name: 'theme',
    usage: 'theme <paper|ink|list>',
    run: (parsed, ctx) => {
      const arg = (parsed.args[0] ?? 'list').toLowerCase();
      if (arg === 'list') {
        return { lines: [line(ctx.ui.shell.themeList.replace('{current}', ctx.actions.getTheme()), 'muted')] };
      }
      if (arg === 'paper' || arg === 'ink') {
        ctx.actions.setTheme(arg);
        ctx.actions.recordDiscovery('theme');
        return { lines: [line(ctx.ui.shell.themeChanged.replace('{theme}', arg), 'ok')] };
      }
      return { lines: [line(ctx.ui.shell.themeList.replace('{current}', ctx.actions.getTheme()), 'warn')] };
    },
  });

  register({
    name: 'lang',
    usage: 'lang <en|fr>',
    run: (parsed, ctx) => {
      const arg = (parsed.args[0] ?? '').toLowerCase();
      if (arg === 'en' || arg === 'fr') {
        ctx.actions.switchLang(arg);
        return { lines: [line(ctx.ui.shell.langSwitching.replace('{lang}', arg.toUpperCase()), 'ok')] };
      }
      return { lines: [line(ctx.ui.shell.missingArg.replace('{usage}', 'lang <en|fr>'), 'warn')] };
    },
  });

  register({
    name: 'gui',
    usage: 'gui',
    run: (_p, ctx) => {
      ctx.actions.closeShell();
      return { lines: [] };
    },
  });

  register({
    name: 'exit',
    usage: 'exit',
    run: (_p, ctx) => ({ lines: [line(ctx.ui.shell.exitHint, 'muted')] }),
  });

  register({
    name: 'geo',
    usage: 'geo',
    run: (_p, ctx) => {
      ctx.actions.openGeo();
      ctx.actions.recordDiscovery('geo');
      return { lines: [line(ctx.ui.shell.geoHint, 'ok')] };
    },
  });

  register({
    name: 'neofetch',
    usage: 'neofetch',
    run: (_p, ctx) => {
      ctx.actions.recordDiscovery('neofetch');
      const artLines = ctx.neofetchArt.split('\n');
      const uptime = computeUptime(ctx.identity.olympiadStart, ctx.lang);
      const infoLines = [
        `${ctx.identity.handle}@ensia`,
        '------------------------',
        ctx.lang === 'fr'
          ? 'Formation : ENSIA, Ingénierie IA (3e année)'
          : 'Edu: ENSIA, AI Engineering (3rd year)',
        ctx.lang === 'fr'
          ? `Équipe olympique depuis : fév. 2023 (${uptime})`
          : `Olympiad team since: Feb 2023 (${uptime})`,
        ctx.lang === 'fr'
          ? `Rôles : entraîneur · organisateur · comité (${ctx.stats.rolesCount} vérifiés)`
          : `Roles: coach · organizer · committee (${ctx.stats.rolesCount} verified)`,
        ctx.lang === 'fr'
          ? `Attestations : ${ctx.stats.certsCount}`
          : `Certificates: ${ctx.stats.certsCount}`,
        'Langs: ar · fr · en',
        `Stack: ${ctx.identity.skills.languages.slice(0, 4).join(' · ')} · Flutter · FastAPI`,
      ];
      const maxRows = Math.max(artLines.length, infoLines.length);
      const out: OutputLine[] = [];
      for (let i = 0; i < maxRows; i++) {
        const left = (artLines[i] ?? '').padEnd(32);
        const right = infoLines[i] ?? '';
        out.push([
          { text: left, kind: 'cmd' },
          { text: right, kind: i === 0 ? 'ok' : 'normal' },
        ]);
      }
      return { lines: out };
    },
  });

  register({
    name: 'git',
    usage: 'git log --career',
    flags: ['--career'],
    run: (parsed, ctx) => {
      if (parsed.args[0] === 'log' && parsed.flags['career']) {
        ctx.actions.recordDiscovery('git-log');
        const graph = buildCareerGitLog(ctx.entries, ctx.lang);
        return { lines: graph.map((l) => line(l)) };
      }
      return { lines: [line('Usage: git log --career', 'muted')] };
    },
  });

  register({
    name: 'solve',
    usage: 'solve [1|2|3]',
    run: (parsed, ctx) => {
      const n = Number(parsed.args[0]);
      if (!n) {
        const out: OutputLine[] = [line(ctx.ui.shell.puzzle.listHeader, 'muted')];
        for (const p of ctx.puzzles) {
          out.push([cmdToken(`solve ${p.id}`, `  [${p.id}] ${p[ctx.lang].title}`)]);
        }
        return { lines: out };
      }
      const puzzle = ctx.puzzles.find((p) => p.id === n);
      if (!puzzle) {
        return { lines: [line(`Puzzle #${parsed.args[0]} not found (1..${ctx.puzzles.length}).`, 'err')] };
      }
      ctx.state.activePuzzleId = puzzle.id;
      ctx.state.hintIndex = 0;
      const loc = puzzle[ctx.lang];
      return {
        lines: [
          line(ctx.ui.shell.puzzle.started.replace('{id}', String(puzzle.id)).replace('{title}', loc.title), 'cmd'),
          line(loc.statement),
          [cmdToken('hint', '[hint]'), { text: '  ', kind: 'normal' }, cmdToken('reveal', '[reveal]')],
        ],
      };
    },
  });

  register({
    name: 'hint',
    usage: 'hint',
    run: (_p, ctx) => {
      if (!ctx.state.activePuzzleId) {
        return { lines: [line(ctx.ui.shell.puzzle.noActive, 'warn')] };
      }
      const puzzle = ctx.puzzles.find((p) => p.id === ctx.state.activePuzzleId)!;
      if (ctx.state.hintIndex >= 3) {
        return { lines: [line(ctx.ui.shell.puzzle.noMoreHints, 'muted')] };
      }
      const idx = ctx.state.hintIndex;
      ctx.state.hintIndex++;
      const label = ctx.ui.shell.puzzle.hintLabel.replace('{n}', String(idx + 1));
      return {
        lines: [
          line(`${label} ${puzzle[ctx.lang].hints[idx]}`, 'ok'),
        ],
      };
    },
  });

  register({
    name: 'answer',
    usage: 'answer <value>',
    run: (parsed, ctx) => {
      if (!ctx.state.activePuzzleId) {
        return { lines: [line(ctx.ui.shell.puzzle.noActive, 'warn')] };
      }
      const val = parsed.args[0];
      if (!val) {
        return { lines: [line(ctx.ui.shell.missingArg.replace('{usage}', 'answer <value>'), 'warn')] };
      }
      const puzzle = ctx.puzzles.find((p) => p.id === ctx.state.activePuzzleId)!;
      if (val.trim() === puzzle.answer) {
        ctx.actions.recordDiscovery('puzzle');
        const loc = puzzle[ctx.lang];
        return {
          lines: [
            line(ctx.ui.shell.puzzle.correct.replace('{answer}', puzzle.answer), 'ok'),
            line(`${ctx.ui.shell.puzzle.coachNoteLabel} ${loc.coachNote}`, 'muted'),
          ],
        };
      }
      return {
        lines: [line(ctx.ui.shell.puzzle.incorrect.replace('{value}', val), 'warn')],
      };
    },
  });

  register({
    name: 'reveal',
    usage: 'reveal',
    run: (_p, ctx) => {
      if (!ctx.state.activePuzzleId) {
        return { lines: [line(ctx.ui.shell.puzzle.noActive, 'warn')] };
      }
      const puzzle = ctx.puzzles.find((p) => p.id === ctx.state.activePuzzleId)!;
      const loc = puzzle[ctx.lang];
      return {
        lines: [
          line(`${ctx.ui.shell.puzzle.solutionLabel} ${loc.solution}`, 'ok'),
          line(`${ctx.ui.shell.puzzle.coachNoteLabel} ${loc.coachNote}`, 'muted'),
        ],
      };
    },
  });

  register({
    name: 'sudo',
    usage: 'sudo [cmd]',
    run: (_p, ctx) => {
      ctx.actions.recordDiscovery('sudo');
      return { lines: [line(ctx.ui.shell.sudo, 'err')] };
    },
  });

  register({
    name: 'found',
    usage: 'found',
    run: (_p, ctx) => {
      const header = ctx.ui.shell.foundTitle
        .replace('{count}', String(ctx.state.discoveries.size))
        .replace('{total}', String(DISCOVERY_IDS.length));
      const out: OutputLine[] = [line(header, 'cmd')];
      for (const id of DISCOVERY_IDS) {
        const done = ctx.state.discoveries.has(id);
        const label = ctx.ui.shell.foundItems[id];
        out.push(line(`  [${done ? 'x' : ' '}] ${label}`, done ? 'ok' : 'muted'));
      }
      return { lines: out };
    },
  });

  return reg;
}

export async function executeCommand(
  rawInput: string,
  registry: Map<string, CommandSpec>,
  ctx: ShellContext
): Promise<CommandResult> {
  const parsed = parseCommand(rawInput);
  if (!parsed.cmd) return { lines: [] };

  // Special easter eggs
  if (parsed.raw.startsWith('rm -rf')) {
    return { lines: [line(ctx.ui.shell.rmRf, 'warn')] };
  }
  if (parsed.cmd === 'vim' || parsed.cmd === 'vi' || parsed.cmd === 'nvim') {
    return { lines: [line(ctx.ui.shell.easterEggs.vim, 'muted')] };
  }
  if (parsed.cmd === 'emacs') {
    return { lines: [line(ctx.ui.shell.easterEggs.emacs, 'muted')] };
  }
  if (parsed.cmd === 'coffee' || parsed.cmd === 'tea') {
    return { lines: [line(ctx.ui.shell.easterEggs.coffee, 'muted')] };
  }
  if (parsed.cmd === '42') {
    return { lines: [line(ctx.ui.shell.easterEggs['42'], 'muted')] };
  }

  const spec = registry.get(parsed.cmd);
  if (!spec) {
    const suggestion = findNearestCommand(parsed.cmd, Array.from(registry.keys()));
    if (suggestion) {
      return {
        lines: [
          line(
            ctx.ui.shell.unknownCommand.replace('{cmd}', parsed.cmd).replace('{suggestion}', suggestion),
            'err'
          ),
        ],
      };
    }
    return {
      lines: [line(ctx.ui.shell.unknownNoSuggestion.replace('{cmd}', parsed.cmd), 'err')],
    };
  }

  if (parsed.flags['help'] && parsed.cmd !== 'help') {
    const desc = ctx.ui.shell.helpCommands[spec.name as keyof typeof ctx.ui.shell.helpCommands] ?? '';
    return {
      lines: [
        line(`${spec.name} — ${desc}`, 'cmd'),
        line(`Usage: ${spec.usage}`, 'muted'),
      ],
    };
  }

  return spec.run(parsed, ctx);
}

export function completeShellInput(
  input: string,
  registry: Map<string, CommandSpec>,
  ctx: ShellContext
): string[] {
  const trimmedLeft = input.trimStart();
  const hasTrailingSpace = /\s$/.test(input);
  const parts = trimmedLeft.split(/\s+/).filter(Boolean);

  if (parts.length === 0 || (parts.length === 1 && !hasTrailingSpace)) {
    const prefix = (parts[0] ?? '').toLowerCase();
    return Array.from(registry.keys())
      .filter((c) => c.startsWith(prefix))
      .sort();
  }

  const cmd = parts[0]!.toLowerCase();
  const last = hasTrailingSpace ? '' : parts[parts.length - 1]!;

  if (last.startsWith('-')) {
    const spec = registry.get(cmd);
    return (spec?.flags ?? ['--help']).filter((f) => f.startsWith(last));
  }

  // Complete VFS paths
  const slashIdx = last.lastIndexOf('/');
  const dirPart = slashIdx >= 0 ? last.slice(0, slashIdx + 1) : '';
  const namePart = slashIdx >= 0 ? last.slice(slashIdx + 1) : last;
  const { node } = resolveVfsPath(ctx.vfsRoot, ctx.state.cwd, dirPart || '.');
  if (!node || node.type !== 'dir') return [];
  const children = listDir(node, namePart.startsWith('.'));
  return children
    .filter((c) => c.name.startsWith(namePart))
    .map((c) => `${dirPart}${c.name}${c.type === 'dir' ? '/' : ''}`);
}
