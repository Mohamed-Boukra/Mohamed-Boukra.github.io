import { describe, it, expect, vi } from 'vitest';
import { getViewModel } from '../../lib/viewModel';
import { PLAIN_PHONE } from '../../data/schema';
import { stripAnsi, width, wrap } from '../ansi';
import { completeInput, executeCommand, type TerminalContext } from '../commands';
import { parseCommand } from '../parser';
import { buildTerminalPayload } from '../payload';
import { buildVirtualFs, getNodeAt, HOME_DIR } from '../vfs';
import { createHash } from 'node:crypto';
import data from '../../data/ctf/challenges.json';
import { buildCtfDir, buildDossier, completionCode, createCtf, hashFlag, unlocked, type Challenge } from '../ctf';
import { sha256, toHex } from '../sha256';

const CHALLENGES = data as unknown as Challenge[];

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
    ctf: createCtf(CHALLENGES),
    download: vi.fn(),
  };
  getNodeAt(ctx.vfs, HOME_DIR)!.children!.set('ctf', buildCtfDir(CHALLENGES, lang));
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
    for (const cmd of ['help', 'ctf', 'ctf list', 'ctf 8', 'hint', 'dossier', 'puzzle', 'puzzle 7', 'puzzle proof', 'timeline', 'projects', 'certs', 'neofetch', 'git log', 'project bea-kyc', 'ls']) {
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

describe('sha256', () => {
  it('agrees with Node at every padding length', () => {
    for (const n of [0, 1, 31, 32, 55, 56, 63, 64, 65, 119, 120, 1000]) {
      const bytes = Uint8Array.from({ length: n }, (_, i) => (i * 37 + n) & 255);
      expect(toHex(sha256(bytes))).toBe(createHash('sha256').update(bytes).digest('hex'));
    }
  });
});

describe('capture the flag', () => {
  // Flags of the first level only: the hints give these commands to everybody
  const answer = (cmd: string, ctx: TerminalContext) => /mb\{[a-z0-9_]+\}/.exec(text(cmd, ctx).join('\n').split('Here is').at(-1)!)![0];

  it('has complete, bilingual challenges in rising levels', () => {
    expect(new Set(CHALLENGES.map((c) => c.id)).size).toBe(CHALLENGES.length);
    expect(new Set(CHALLENGES.map((c) => c.hash)).size).toBe(CHALLENGES.length);
    CHALLENGES.forEach((c, i) => {
      expect(c.hash).toMatch(/^[0-9a-f]{64}$/);
      expect(c.tier).toBeGreaterThanOrEqual(CHALLENGES[i - 1]?.tier ?? 1);
      expect(c.en.hints.length).toBe(c.fr.hints.length);
      for (const words of [c.en, c.fr]) expect(words.title && words.brief && words.hints.every(Boolean)).toBeTruthy();
    });
  });

  it('never publishes a flag beyond the ones players are meant to read', () => {
    const hashes = new Set(CHALLENGES.map((c) => c.hash));
    const meant = ['hello', 'hidden', 'haystack', 'twins'];
    for (const c of CHALLENGES.filter((x) => !meant.includes(x.id))) {
      for (const flag of JSON.stringify(c).match(/mb\{[a-z0-9_]+\}/g) ?? []) expect(hashes.has(hashFlag(flag)), c.id).toBe(false);
    }
  });

  it('solves the first levels with the commands from the hints, and opens the dossier', () => {
    const ctx = makeContext();
    const steps = ['cat note.txt', 'cat .not-empty.txt', 'grep mb{ server.log', 'rev mirror.txt', 'base64 -d message.txt', 'rot 13 letter.txt', 'xxd -r -p fingers.txt'];
    steps.forEach((cmd, i) => {
      executeCommand(`ctf ${i + 1}`, ctx);
      const res = text(`flag ${answer(cmd, ctx)}`, ctx).join('\n');
      expect(res, cmd).toContain(`${i + 1}/50`);
      expect(res, cmd).toContain(`piece ${i + 1} of`);
    });
    executeCommand('ctf 9', ctx);
    expect(text(`flag ${answer('sort crowd.txt | uniq -u', ctx)}`, ctx).join()).toContain('8/50');
    executeCommand('ctf 10', ctx);
    expect(text(`flag ${answer('base64 -d onion.txt | xxd -r -p | rev', ctx)}`, ctx).join()).toContain('9/50');
    executeCommand('ctf 11', ctx);
    expect(text(`flag ${answer('ascii switches.txt', ctx)}`, ctx).join()).toContain('10/50');
    executeCommand('ctf 13', ctx);
    expect(text(`flag ${answer('vigenere ensia bag.txt', ctx)}`, ctx).join()).toContain('11/50');
    expect(text('dossier', ctx).join('\n')).toContain('ENSIA');
    expect(executeCommand('flag mb{not_a_flag}', ctx).isError).toBe(true);
    expect(text('ctf proof', ctx)[0]).toContain('39 still');
    executeCommand('ctf reset yes', ctx);
    expect(text('ctf', ctx).join()).toContain('0 of 50');
  });

  it('handles binary files, hidden files and downloads', () => {
    const ctx = makeContext();
    executeCommand('ctf luggage', ctx);
    expect(executeCommand('cat board.png', ctx).isError).toBe(true);
    expect(text('xxd board.png', ctx)[0]).toContain('8950 4e47');
    expect(text('strings board.png', ctx).join()).toContain('zTXt');
    executeCommand('download board.png', ctx);
    expect(ctx.download).toHaveBeenCalledWith('board.png', expect.any(Uint8Array));
    executeCommand('ctf 2', ctx);
    expect(text('ls', ctx).join()).not.toContain('not-empty');
    expect(text('ls -a', ctx).join()).toContain('.not-empty.txt');
    expect(completeInput('cat ', ctx).options.join()).not.toContain('not-empty');
  });

  it('encodes and decodes', () => {
    expect(text('echo hello | base64 | base64 -d')).toEqual(['hello']);
    expect(text('echo hello | xxd -p | xxd -r -p')).toEqual(['hello']);
    expect(text("echo abc | tr 'a-z' 'b-za'")).toEqual(['bcd']);
    expect(text('echo 6d62 | xor 0x01')).toEqual(['lc']);
    expect(text('echo zz | xor 01').join()).toContain('form');
  });

  it.each(['en', 'fr'] as const)('the dossier in %s holds only page data and completes with the last flag', (lang) => {
    const pieces = buildDossier(makeContext(lang).payload);
    expect(pieces.filter((p) => p.kind === 'certificate')).toHaveLength(12);
    expect(pieces.slice(0, 5).map((p) => p.kind)).toEqual(['education', 'skills', 'certificate', 'role', 'project']);
    expect(JSON.stringify(pieces)).not.toMatch(PLAIN_PHONE);
    expect(unlocked(pieces, 49, 50).length).toBeLessThan(pieces.length);
    expect(unlocked(pieces, 50, 50)).toHaveLength(pieces.length);
    expect(completionCode(createCtf(CHALLENGES))).toMatch(/^[0-9a-f]{16}$/);
  });
});
