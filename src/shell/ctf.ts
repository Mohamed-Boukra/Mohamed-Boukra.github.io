import type { Locale } from '../lib/data';
import { formatDateRange } from '../lib/format';
import { base64Decode, encode, latin1 } from './decode';
import { sha256, toHex } from './sha256';
import { strings } from './strings';
import type { TerminalPayload, VfsNode } from './vfs';

/**
 * The capture-the-flag game. Only slow hashes of the flags are published: the answers, the generator
 * and a solver that recovers every flag from these public files live in ctf-private/ (ignored by git).
 */
interface Wording {
  title: string;
  brief: string;
  hints: string[];
}
export interface Challenge extends Record<Locale, Wording> {
  id: string;
  tier: number;
  cat: string;
  files: Record<string, string | { b64: string }>;
  hash: string;
}

/** What one solved challenge gives: a real piece of the portfolio, read from the same data as the page. */
export interface Piece {
  kind: 'education' | 'skills' | 'certificate' | 'role' | 'project' | 'contact';
  title: string;
  text: string;
  url?: string;
}

export interface CtfState {
  challenges: Challenge[];
  /** Challenge id to the flag that solved it. */
  solved: Record<string, string>;
  /** Challenge being worked on, as an index. */
  current: number;
  /** Hints already shown, by challenge id. */
  hinted: Record<string, number>;
  save: () => void;
}

export const TIERS = [1, 2, 3, 4, 5, 6];
export const POINTS = [0, 10, 25, 50, 100, 200, 500];
const STORAGE_KEY = 'ctfSolved';
const ROUNDS = 20000;

export const folderName = (c: Challenge, index: number) => `${String(index + 1).padStart(2, '0')}-${c.id}`;
export const points = (state: CtfState) => state.challenges.reduce((sum, c) => sum + (state.solved[c.id] ? POINTS[c.tier]! : 0), 0);
export const solvedCount = (state: CtfState) => state.challenges.filter((c) => state.solved[c.id]).length;

/** Slow on purpose, so the published hashes are not worth guessing against. */
export function hashFlag(flag: string): string {
  let h = sha256(encode(`mb-ctf:${flag}`));
  for (let i = 0; i < ROUNDS; i++) h = sha256(h);
  return toHex(h);
}

export function createCtf(challenges: Challenge[]): CtfState {
  let solved: Record<string, string> = {};
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}');
    if (saved && typeof saved === 'object') {
      solved = Object.fromEntries(Object.entries(saved).filter(([id, f]) => typeof f === 'string' && challenges.some((c) => c.id === id)));
    }
  } catch {
    // private mode or damaged data: start fresh
  }
  const state: CtfState = {
    challenges,
    solved,
    current: -1,
    hinted: {},
    save: () => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state.solved));
      } catch {
        // progress then lasts for this visit only
      }
    },
  };
  return state;
}

/** Checks a flag against every challenge at once. */
export function submitFlag(state: CtfState, raw: string): { index: number; isNew: boolean } | null {
  const inner = /^(?:mb\{)?([^{}]+)\}?$/i.exec(raw.trim())?.[1]?.toLowerCase();
  if (!inner) return null;
  const flag = `mb{${inner}}`;
  const hash = hashFlag(flag);
  const index = state.challenges.findIndex((c) => c.hash === hash);
  if (index < 0) return null;
  const { id } = state.challenges[index]!;
  const isNew = !state.solved[id];
  state.solved[id] = flag;
  state.save();
  return { index, isNew };
}

/** Next unsolved challenge after the given one, starting over at the end. */
export function nextUnsolved(state: CtfState, after = -1): number {
  const n = state.challenges.length;
  for (let i = 1; i <= n; i++) {
    const at = (after + i + n) % n;
    if (!state.solved[state.challenges[at]!.id]) return at;
  }
  return -1;
}

/** Proof that all flags were found: anyone holding the answers can recompute it. */
export const completionCode = (state: CtfState) =>
  toHex(sha256(encode(state.challenges.map((c) => state.solved[c.id] ?? '').join('\n')))).slice(0, 16);

export function buildCtfDir(challenges: Challenge[], lang: Locale): VfsNode {
  const dir = (name: string): VfsNode => ({ type: 'dir', name, perms: 'drwxr-xr-x', size: 4096, children: new Map() });
  const root = dir('ctf');
  challenges.forEach((c, i) => {
    const folder = dir(folderName(c, i));
    const file = (name: string, content: string, binary = false) =>
      folder.children!.set(name, { type: 'file', name, perms: '-rw-r--r--', size: content.length, content, ...(binary ? { binary } : {}) });
    file('brief.txt', `${c[lang].title}\n\n${c[lang].brief}`);
    for (const [name, data] of Object.entries(c.files)) {
      if (typeof data === 'string') file(name, data.replace(/\n$/, ''));
      else file(name, latin1(base64Decode(data.b64) ?? new Uint8Array()), true);
    }
    root.children!.set(folder.name, folder);
  });
  return root;
}

/** Pieces in the order they unlock: education, skills, certificates, roles and projects take turns. */
export function buildDossier(payload: TerminalPayload): Piece[] {
  const { entries, identity, lang, ui } = payload;
  const t = strings[lang];
  const queues: Record<Piece['kind'], Piece[]> = { education: [], skills: [], certificate: [], role: [], project: [], contact: [] };
  const seen = new Set<string>();

  for (const [key, list] of Object.entries(identity.skills)) {
    queues.skills.push({ kind: 'skills', title: t.skills[key as keyof typeof t.skills], text: list.join(', ') });
  }
  queues.skills.push({ kind: 'skills', title: ui.about.languagesLabel, text: identity.languagesSpoken.map((l) => `${l.name} (${l.level})`).join(', ') });

  for (const e of entries) {
    const dates = formatDateRange(e.start, e.end, lang);
    const title = dates ? `${e.text.title}, ${dates}` : e.text.title;
    const bullets = e.text.bullets ?? [];
    if (e.kind === 'education' || e.kind === 'project') {
      const queue = e.kind === 'education' ? queues.education : queues.project;
      queue.push({ kind: e.kind, title, text: e.text.summary });
      for (const b of bullets) queue.push({ kind: e.kind, title: e.text.title, text: b });
    }
    if (e.kind === 'experience') queues.role.push({ kind: 'role', title, text: e.text.summary });
    // The same twelve as the gallery
    if (e.kind === 'competition' || e.kind === 'project' || e.id === 'aoa-trainer') {
      for (const url of e.resolvedEvidence) {
        if (seen.has(url)) continue;
        seen.add(url);
        queues.certificate.push({ kind: 'certificate', title: e.kind === 'project' ? 'TechnoCraft 2026' : title, text: e.role ? `${ui.roles[e.role]}. ${e.text.summary}` : e.text.summary, url });
      }
    }
  }

  const out: Piece[] = [];
  const turns = [queues.education, queues.skills, queues.certificate, queues.role, queues.project];
  while (turns.some((q) => q.length)) for (const q of turns) if (q.length) out.push(q.shift()!);
  out.push({ kind: 'contact', title: identity.email, text: t.ctf.lastPiece, url: `mailto:${identity.email}` });
  return out;
}

/** The dossier fills with every solve and is complete with the last one, however many pieces there are. */
export const unlocked = (pieces: Piece[], solved: number, total: number) =>
  pieces.slice(0, solved >= total ? pieces.length : Math.min(pieces.length - 1, solved));
