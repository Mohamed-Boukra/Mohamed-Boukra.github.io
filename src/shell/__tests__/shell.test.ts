import { describe, it, expect, vi } from 'vitest';
import { getViewModel } from '../../lib/viewModel';
import { PLAIN_PHONE } from '../../data/schema';
import { stripAnsi, width, wrap } from '../ansi';
import { completeInput, executeCommand, type TerminalContext } from '../commands';
import { parseCommand } from '../parser';
import { buildTerminalPayload } from '../payload';
import { buildVirtualFs, HOME_DIR } from '../vfs';

function makeContext(lang: 'en' | 'fr' = 'en', cols = 100): TerminalContext {
  const payload = buildTerminalPayload(getViewModel(lang));
  const ctx: TerminalContext = {
    payload,
    vfs: buildVirtualFs(payload),
    cwd: HOME_DIR,
    cols,
    history: [],
    aliases: new Map([['ll', 'ls -l']]),
    setCwd: (next) => {
      ctx.cwd = next;
    },
    setTheme: vi.fn(),
    getTheme: () => 'light',
    switchLang: vi.fn(),
    clear: vi.fn(),
    close: vi.fn(),
    openUrl: vi.fn(),
    goTo: vi.fn(),
    startHead: vi.fn(),
  };
  return ctx;
}
const text = (cmd: string, ctx = makeContext()) => executeCommand(cmd, ctx).lines.map(stripAnsi);

describe('parser', () => {
  it('reads switches, option values and quotes', () => {
    expect(parseCommand('ls -la projects')).toMatchObject({ args: ['projects'], flags: { l: true, a: true } });
    expect(parseCommand('head -n 5 about.md')).toMatchObject({ args: ['about.md'], flags: { n: '5' } });
    expect(parseCommand('tail -3 about.md')).toMatchObject({ args: ['about.md'], flags: { n: '3' } });
    expect(parseCommand('find projects -name "*.md"')).toMatchObject({ args: ['projects'], flags: { name: '*.md' } });
    expect(parseCommand('cv --lang fr').flags).toEqual({ lang: 'fr' });
  });
});

describe('commands', () => {
  it('honours head -n and find -name', () => {
    expect(text('head -n 2 about.md')).toHaveLength(2);
    expect(text('cat about.md | tail -n 1')).toHaveLength(1);
    expect(text('find projects -name "bea*"')).toEqual(['projects/bea-kyc.md']);
  });

  it('pipes, chains and stops a chain on error', () => {
    expect(text('whoami && pwd')).toEqual(['guest', HOME_DIR]);
    expect(text('ps | grep amo').join()).toContain('amo-external-relations');
    expect(text('cat nope && whoami')).toHaveLength(1);
    expect(text('cat nope ; whoami').at(-1)).toBe('guest');
    expect(text('echo "a | b ; c"')).toEqual(['a | b ; c']);
  });

  it('moves through folders and expands globs', () => {
    const ctx = makeContext();
    executeCommand('cd projects', ctx);
    expect(ctx.cwd).toBe(`${HOME_DIR}/projects`);
    expect(text('ls bea*', ctx)).toEqual(['bea-kyc.md']);
    expect(executeCommand('cd ../nowhere', ctx).isError).toBe(true);
  });

  it('suggests the nearest command and survives prototype names', () => {
    expect(text('neofecth')[0]).toContain('neofetch');
    for (const name of ['constructor', '__proto__', 'toString']) {
      expect(executeCommand(name, makeContext()).isError).toBe(true);
    }
  });

  it('opens only known targets', () => {
    const ctx = makeContext();
    executeCommand('open 1', ctx);
    expect(ctx.openUrl).toHaveBeenCalledWith(expect.stringMatching(/^\/certs\//));
    expect(executeCommand('open //evil.example', ctx).isError).toBe(true);
    expect(executeCommand('open javascript:alert(1)', ctx).isError).toBe(true);
    expect(ctx.openUrl).toHaveBeenCalledTimes(1);
  });

  it('lists all 12 certificates once', () => {
    expect(text('certs')).toHaveLength(12);
  });

  it('completes commands, projects, sections and paths', () => {
    const ctx = makeContext();
    expect(completeInput('neof', ctx).line).toBe('neofetch ');
    expect(completeInput('project bea', ctx).line).toBe('project bea-kyc ');
    expect(completeInput('goto jo', ctx).line).toBe('goto journey ');
    expect(completeInput('cat projects/not', ctx).line).toBe('cat projects/notibac.md ');
    expect(completeInput('cd pro', ctx).line).toBe('cd projects/');
    expect(completeInput('ls | gr', ctx).line).toBe('ls | grep ');
  });

  it.each(['en', 'fr'] as const)('fits a 38-column phone screen in %s', (lang) => {
    expect(text('puzzle 12').join(' ')).toContain('171 = 2 × 85 + 1');
    for (const cmd of ['help', 'puzzle', 'puzzle 7', 'puzzle proof', 'timeline', 'projects', 'certs', 'neofetch', 'git log', 'project bea-kyc', 'ls']) {
      for (const line of executeCommand(cmd, makeContext(lang, 38)).lines) {
        for (const part of wrap(line, 38)) {
          const longestWord = Math.max(...stripAnsi(part).trim().split(/ +/).map(width));
          expect(width(part), `${cmd}: ${stripAnsi(part)}`).toBeLessThanOrEqual(Math.max(38, longestWord + 4));
        }
      }
    }
  });

  it('never carries a phone number', () => {
    for (const lang of ['en', 'fr'] as const) {
      expect(JSON.stringify(makeContext(lang).payload)).not.toMatch(PLAIN_PHONE);
      expect(JSON.stringify(makeContext(lang).payload)).not.toMatch(/phoneB64|"source"|self-reported/);
    }
  });
});
