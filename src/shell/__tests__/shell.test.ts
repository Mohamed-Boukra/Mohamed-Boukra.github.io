import { describe, it, expect, vi } from 'vitest';
import { parseCommand, findNearestCommand } from '../parser';
import { buildVirtualFs, getNodeAt, HOME_DIR, resolvePath, type TerminalPayload } from '../vfs';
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
  let cwd = HOME_DIR;

  return {
    payload,
    vfs,
    get cwd() {
      return cwd;
    },
    history: [],
    aliases: new Map(),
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
    openContact: vi.fn(),
  };
}

describe('Terminal parser, Linux VFS, and commands', () => {
  it('parses flags and quotes', () => {
    const p = parseCommand('ls -lah');
    expect(p.cmd).toBe('ls');
    expect(p.flags['l']).toBe(true);
    expect(p.flags['a']).toBe(true);
    expect(p.flags['h']).toBe(true);
  });

  it('suggests nearest command on typo', () => {
    expect(findNearestCommand('neofecth', [...ALLOWED_COMMANDS])).toBe('neofetch');
  });

  it('traverses /home/mohamed, /etc/motd, and /var/log/journey.log', async () => {
    const ctx = makeTestContext('en');
    const pwdRes = await executeCommand('pwd', ctx);
    expect(pwdRes.lines[0]).toBe('/home/mohamed');

    const lsRes = await executeCommand('ls', ctx);
    expect(lsRes.lines[0]).toContain('projects/');
    expect(lsRes.lines[0]).toContain('certificates/');

    await executeCommand('cd projects', ctx);
    expect(ctx.cwd).toBe('/home/mohamed/projects');

    const node = getNodeAt(ctx.vfs, resolvePath(ctx.cwd, 'bea-kyc.md'));
    expect(node?.type).toBe('file');
    expect(getNodeAt(ctx.vfs, '/etc/motd')?.type).toBe('file');
    expect(getNodeAt(ctx.vfs, '/var/log/journey.log')?.type).toBe('file');
  });

  it('autocompletes allowed commands', () => {
    expect(completeShellInput('neof')).toBe('neofetch');
    expect(completeShellInput('finger')).toBe('finger');
  });

  it('runs Linux commands, pipes, and chains (&&)', async () => {
    const ctx = makeTestContext('en');
    const fingerRes = await executeCommand('finger mohamed', ctx);
    expect(fingerRes.lines.join('\n')).toContain('Mohamed Boukra');

    const psRes = await executeCommand('ps aux | grep amo', ctx);
    expect(psRes.lines.join('\n')).toContain('amo-external-relations');

    const chainRes = await executeCommand('whoami && pwd', ctx);
    expect(chainRes.lines).toEqual(['guest', '/home/mohamed']);

    const errRes = await executeCommand('nonexistent', ctx);
    expect(errRes.isError).toBe(true);
    expect(errRes.lines[0]).toContain('bash: nonexistent: command not found');
  });
});
