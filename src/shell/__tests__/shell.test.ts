import { describe, it, expect, vi } from 'vitest';
import { parseCommand, findNearestCommand } from '../parser';
import { buildVirtualFs, getNodeAt, resolvePath, type TerminalPayload } from '../vfs';
import { ALLOWED_COMMANDS, completeShellInput, executeCommand, type TerminalContext } from '../commands';
import { getIdentity, getResolvedEntries, getUi, computeHeroStats } from '../../lib/data';

function makeTestContext(lang: 'en' | 'fr' = 'en'): TerminalContext {
  const ui = getUi(lang);
  const identity = getIdentity();
  const entries = getResolvedEntries(lang);
  const stats = computeHeroStats();

  const payload: TerminalPayload = {
    lang,
    identity: {
      name: identity.name,
      nameAr: identity.nameAr,
      handle: identity.handle,
      location: identity.location[lang],
      email: identity.email,
      phoneB64: identity.phoneB64,
      phoneLocalB64: identity.phoneLocalB64,
      github: identity.github,
      linkedin: identity.linkedin,
      siteUrl: identity.siteUrl,
      languagesSpoken: identity.languagesSpoken[lang],
      skills: identity.skills,
      interests: identity.interests[lang],
    },
    stats,
    ui: {
      terminal: ui.terminal,
      labels: ui.labels,
      roles: ui.roles,
      about: ui.about,
    },
    entries,
  };

  const vfs = buildVirtualFs(payload);
  let cwd = '/';

  return {
    payload,
    vfs,
    get cwd() {
      return cwd;
    },
    setCwd: (next) => {
      cwd = next;
    },
    setTheme: vi.fn(),
    getTheme: () => 'light',
    switchLang: vi.fn(),
    clear: vi.fn(),
    close: vi.fn(),
    copyText: vi.fn(async () => {}),
    openUrl: vi.fn(),
  };
}

describe('Terminal parser, VFS, and commands', () => {
  it('parses quoted arguments and flags', () => {
    const p = parseCommand('competitions --role coach --year 2025');
    expect(p.cmd).toBe('competitions');
    expect(p.flags['role']).toBe('coach');
    expect(p.flags['year']).toBe('2025');
  });

  it('suggests nearest command on typo', () => {
    expect(findNearestCommand('proejcts', [...ALLOWED_COMMANDS])).toBe('projects');
  });

  it('lists and traverses the virtual filesystem', async () => {
    const ctx = makeTestContext('en');
    const lsRes = await executeCommand('ls', ctx);
    expect(lsRes.lines[0]).toContain('about.md');
    expect(lsRes.lines[0]).toContain('projects/');

    await executeCommand('cd projects', ctx);
    expect(ctx.cwd).toBe('/projects');

    const node = getNodeAt(ctx.vfs, resolvePath(ctx.cwd, 'bea-kyc.md'));
    expect(node?.type).toBe('file');
  });

  it('autocompletes allowed commands', () => {
    expect(completeShellInput('comp')).toBe('competitions');
    expect(completeShellInput('proj')).toBe('projects');
  });

  it('runs about, projects, and competitions commands', async () => {
    const ctx = makeTestContext('en');
    const aboutRes = await executeCommand('about', ctx);
    expect(aboutRes.lines.join('\n')).toContain('Mohamed Boukra');

    const projRes = await executeCommand('projects --tech Flutter', ctx);
    expect(projRes.lines.join('\n')).toContain('NotiBac');

    const compRes = await executeCommand('competitions --role coach', ctx);
    expect(compRes.lines.join('\n')).toContain('Algerian Mathematical Olympiad');
  });
});
