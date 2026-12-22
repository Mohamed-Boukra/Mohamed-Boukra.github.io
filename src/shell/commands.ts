import { findNearestCommand, parseCommand, type ParsedCommand } from './parser';
import { getNodeAt, resolvePath, type TerminalPayload, type VfsNode } from './vfs';

export const ALLOWED_COMMANDS = [
  'help',
  'about',
  'ls',
  'cd',
  'cat',
  'projects',
  'competitions',
  'skills',
  'contact',
  'cv',
  'theme',
  'lang',
  'clear',
  'exit',
] as const;

export const MB_ASCII_BANNER = [
  '  ███╗   ███╗ ██████╗ ',
  '  ████╗ ████║ ██╔══██╗',
  '  ██╔████╔██║ ██████╔╝',
  '  ██║╚██╔╝██║ ██╔══██╗',
  '  ██║ ╚═╝ ██║ ██████╔╝',
  '  ╚═╝     ╚═╝ ╚═════╝ ',
].join('\n');

export interface TerminalContext {
  payload: TerminalPayload;
  vfs: VfsNode;
  cwd: string;
  setCwd: (next: string) => void;
  setTheme: (theme: 'light' | 'dark') => void;
  getTheme: () => 'light' | 'dark';
  switchLang: (lang: 'en' | 'fr') => void;
  clear: () => void;
  close: () => void;
  copyText: (text: string) => Promise<void>;
  openUrl: (url: string) => void;
}

export interface CommandResult {
  lines: string[];
  isError?: boolean;
}

export async function executeCommand(raw: string, ctx: TerminalContext): Promise<CommandResult> {
  const parsed: ParsedCommand = parseCommand(raw);
  const { cmd, args, flags } = parsed;
  const { payload, vfs } = ctx;
  const { ui, identity, entries } = payload;

  if (!cmd) return { lines: [] };

  switch (cmd) {
    case 'help': {
      const lines = [ui.terminal.helpHeader, ''];
      for (const name of ALLOWED_COMMANDS) {
        const desc = ui.terminal.helpCommands[name] ?? '';
        lines.push(`  ${name.padEnd(14)} ${desc}`);
      }
      return { lines };
    }

    case 'about': {
      return {
        lines: [
          MB_ASCII_BANNER,
          '',
          `${identity.name} (${identity.nameAr}) — ${identity.location}`,
          '',
          ...ui.about.paragraphs,
          '',
          `${ui.about.languagesLabel}: ${identity.languagesSpoken.map((l) => `${l.name} (${l.level})`).join(', ')}`,
        ],
      };
    }

    case 'ls': {
      const targetPath = args[0] ? resolvePath(ctx.cwd, args[0]) : ctx.cwd;
      const node = getNodeAt(vfs, targetPath);
      if (!node) {
        return { lines: [ui.terminal.notFound.replace('{path}', targetPath)], isError: true };
      }
      if (node.type === 'file') return { lines: [node.name] };
      const names = Array.from(node.children?.values() ?? []).map((n) =>
        n.type === 'dir' ? `${n.name}/` : n.name
      );
      return { lines: [names.join('  ')] };
    }

    case 'cd': {
      const target = args[0] ?? '/';
      const next = resolvePath(ctx.cwd, target);
      const node = getNodeAt(vfs, next);
      if (!node) {
        return { lines: [ui.terminal.notFound.replace('{path}', next)], isError: true };
      }
      if (node.type !== 'dir') {
        return { lines: [ui.terminal.notDirectory.replace('{path}', next)], isError: true };
      }
      ctx.setCwd(next);
      return { lines: [next] };
    }

    case 'cat': {
      if (!args[0]) {
        return { lines: [ui.terminal.missingArg.replace('{usage}', 'cat <file>')], isError: true };
      }
      const target = resolvePath(ctx.cwd, args[0]);
      const node = getNodeAt(vfs, target);
      if (!node) {
        return { lines: [ui.terminal.notFound.replace('{path}', target)], isError: true };
      }
      if (node.type === 'dir') {
        return { lines: [ui.terminal.isDirectory.replace('{path}', target)], isError: true };
      }
      return { lines: (node.content ?? '').split('\n') };
    }

    case 'projects': {
      const tech = typeof flags['tech'] === 'string' ? flags['tech'].toLowerCase() : null;
      const projects = entries.filter((e) => e.kind === 'project' && e.featured);
      const filtered = tech
        ? projects.filter((p) => (p.tags ?? []).some((t) => t.toLowerCase().includes(tech)))
        : projects;
      if (filtered.length === 0) {
        return { lines: ['No matching projects.'] };
      }
      const lines: string[] = [];
      for (const p of filtered) {
        lines.push(`* ${p.text.title}${p.text.highlight ? ` — ${p.text.highlight}` : ''}`);
        lines.push(`  ${p.text.summary}`);
        if (p.tags?.length) lines.push(`  [${p.tags.join(', ')}]`);
        lines.push('');
      }
      return { lines };
    }

    case 'competitions': {
      const roleFilter = typeof flags['role'] === 'string' ? flags['role'].toLowerCase() : null;
      const yearFilter = typeof flags['year'] === 'string' ? flags['year'] : null;
      let comps = entries.filter((e) => e.kind === 'competition');
      if (roleFilter) comps = comps.filter((c) => c.role?.toLowerCase() === roleFilter);
      if (yearFilter) {
        comps = comps.filter(
          (c) => String(c.editionYear ?? '') === yearFilter || (c.start ?? '').startsWith(yearFilter)
        );
      }
      if (comps.length === 0) return { lines: ['No matching competitions.'] };
      return {
        lines: comps.map((c) => {
          const yr = c.editionYear ?? c.start?.slice(0, 4) ?? '—';
          const roleLabel = c.role ? ui.roles[c.role] ?? c.role : '';
          return `${yr}  [${roleLabel}]  ${c.text.title}`;
        }),
      };
    }

    case 'skills': {
      return {
        lines: [
          `Languages: ${identity.skills.languages.join(', ')}`,
          `Mobile & Backend: ${identity.skills.mobileAndBackend.join(', ')}`,
          `Tools: ${identity.skills.tools.join(', ')}`,
          `Systems: ${identity.skills.systems.join(', ')}`,
          `Familiar: ${identity.skills.familiar.join(', ')}`,
        ],
      };
    }

    case 'contact': {
      if (flags['copy']) {
        await ctx.copyText(identity.email);
      }
      return {
        lines: [
          `Email:    ${identity.email}${flags['copy'] ? ' (copied)' : ''}`,
          `GitHub:   ${identity.github}`,
          `LinkedIn: ${identity.linkedin}`,
          `Location: ${identity.location}`,
        ],
      };
    }

    case 'cv': {
      const targetLang = flags['lang'] === 'fr' ? 'fr' : flags['lang'] === 'en' ? 'en' : payload.lang;
      const url = `/Mohamed_Boukra_CV_${targetLang}.pdf`;
      ctx.openUrl(url);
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

    case 'clear': {
      ctx.clear();
      return { lines: [] };
    }

    case 'exit': {
      ctx.close();
      return { lines: [] };
    }

    default: {
      const nearest = findNearestCommand(cmd, [...ALLOWED_COMMANDS]);
      const msg = nearest
        ? ui.terminal.unknownCommand.replace('{cmd}', cmd).replace('{suggestion}', nearest)
        : ui.terminal.unknownNoSuggestion.replace('{cmd}', cmd);
      return { lines: [msg], isError: true };
    }
  }
}

export function completeShellInput(value: string): string | null {
  const trimmed = value.trimStart().toLowerCase();
  if (!trimmed || trimmed.includes(' ')) return null;
  const match = ALLOWED_COMMANDS.find((c) => c.startsWith(trimmed));
  return match ?? null;
}
