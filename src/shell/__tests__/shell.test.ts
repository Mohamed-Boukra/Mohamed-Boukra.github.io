import { describe, it, expect, vi } from 'vitest';
import { parseCommand, findNearestCommand } from '../parser';
import { buildVirtualFs, resolveVfsPath, listDir } from '../vfs';
import {
  createCommandRegistry,
  executeCommand,
  completeShellInput,
  type ShellContext,
} from '../commands';
import {
  getIdentity,
  getResolvedEntries,
  getUi,
  getPuzzles,
  computeHeroStats,
} from '../../lib/data';

function makeTestContext(lang: 'en' | 'fr' = 'en'): ShellContext {
  const ui = getUi(lang);
  const identity = getIdentity();
  const entries = getResolvedEntries(lang);
  const puzzles = getPuzzles();
  const stats = computeHeroStats();
  const phoneDecoded = '+213 780 38 28 96';
  const vfsRoot = buildVirtualFs({ lang, ui, identity, entries, puzzles, phoneDecoded });

  const discoveries = new Set<string>();

  return {
    lang,
    ui,
    identity,
    entries,
    puzzles,
    stats,
    neofetchArt: 'ART',
    phoneDecoded,
    vfsRoot,
    state: {
      cwd: '~',
      history: [],
      activePuzzleId: null,
      hintIndex: 0,
      discoveries,
    },
    actions: {
      closeShell: vi.fn(),
      clearOutput: vi.fn(),
      setTheme: vi.fn(),
      getTheme: () => 'paper',
      switchLang: vi.fn(),
      jumpToSection: vi.fn(),
      openUrl: vi.fn(),
      copyText: vi.fn(async () => true),
      openGeo: vi.fn(),
      recordDiscovery: (id) => discoveries.add(id),
    },
  };
}

describe('Shell parser, VFS, and commands', () => {
  it('parses quoted arguments and flags', () => {
    const p = parseCommand('competitions --role coach --year 2025');
    expect(p.cmd).toBe('competitions');
    expect(p.flags['role']).toBe('coach');
    expect(p.flags['year']).toBe('2025');
  });

  it('suggests nearest command on typo', () => {
    expect(findNearestCommand('proejcts', ['projects', 'competitions', 'skills'])).toBe('projects');
  });

  it('hides .secrets unless ls -a is used', async () => {
    const ctx = makeTestContext('en');
    const reg = createCommandRegistry();
    const { node } = resolveVfsPath(ctx.vfsRoot, '~', '.');
    expect(listDir(node!, false).some((n) => n.name === '.secrets')).toBe(false);
    expect(listDir(node!, true).some((n) => n.name === '.secrets')).toBe(true);

    await executeCommand('ls -a', reg, ctx);
    expect(ctx.state.discoveries.has('secrets')).toBe(true);
  });

  it('autocompletes commands and paths', () => {
    const ctx = makeTestContext('en');
    const reg = createCommandRegistry();
    expect(completeShellInput('comp', reg, ctx)).toContain('competitions');
    expect(completeShellInput('cat educ', reg, ctx)).toEqual(['education/']);
  });

  it('runs solve 1 -> hint -> answer 45 flow', async () => {
    const ctx = makeTestContext('en');
    const reg = createCommandRegistry();

    const s = await executeCommand('solve 1', reg, ctx);
    expect(s.lines[0]?.[0]?.text).toContain('Puzzle #1');

    const h1 = await executeCommand('hint', reg, ctx);
    expect(h1.lines[0]?.[0]?.text).toContain('Hint 1/3');

    const ans = await executeCommand('answer 45', reg, ctx);
    expect(ans.lines[0]?.[0]?.text).toContain('Correct');
    expect(ctx.state.discoveries.has('puzzle')).toBe(true);
  });

  it('triggers sudo and man man easter eggs', async () => {
    const ctx = makeTestContext('en');
    const reg = createCommandRegistry();

    const sudoRes = await executeCommand('sudo rm -rf /', reg, ctx);
    expect(sudoRes.lines[0]?.[0]?.text).toContain('Problem Selection Committee');
    expect(ctx.state.discoveries.has('sudo')).toBe(true);

    const manRes = await executeCommand('man man', reg, ctx);
    expect(manRes.lines[0]?.[0]?.text).toContain('MAN(1)');
    expect(ctx.state.discoveries.has('man-man')).toBe(true);
  });
});
