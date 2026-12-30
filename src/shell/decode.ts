/** The small text tools of the terminal: enough to play the first levels of the CTF without leaving the page. */
import { sha256, toHex } from './sha256';

const utf8 = new TextEncoder();
export const encode = (text: string) => utf8.encode(text);
export const latin1 = (bytes: Uint8Array) => Array.from(bytes, (b) => String.fromCharCode(b)).join('');
export const fromLatin1 = (text: string) => Uint8Array.from(text, (c) => c.charCodeAt(0));
/** Bytes as text when they are valid UTF-8, otherwise with a dot for each byte that cannot be shown. */
export function show(bytes: Uint8Array): string {
  try {
    const text = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
    // Control characters could otherwise steer the terminal
    return Array.from(text, (c) => (c < ' ' && c !== '\n' && c !== '\t') || c === '\x7f' ? '.' : c).join('');
  } catch {
    return Array.from(bytes, printable).join('');
  }
}
const printable = (b: number) => (b >= 32 && b < 127 ? String.fromCharCode(b) : '.');

export function parseHex(text: string): Uint8Array | null {
  const hex = text.replace(/\s+/g, '');
  if (!hex || hex.length % 2 || /[^0-9a-f]/i.test(hex)) return null;
  return Uint8Array.from(hex.match(/../g)!, (h) => parseInt(h, 16));
}

export function base64Decode(text: string): Uint8Array | null {
  try {
    return fromLatin1(atob(text.replace(/\s+/g, '').replace(/-/g, '+').replace(/_/g, '/')));
  } catch {
    return null;
  }
}
export const base64Encode = (bytes: Uint8Array) => btoa(latin1(bytes));

export function hexDump(bytes: Uint8Array): string[] {
  return Array.from({ length: Math.ceil(bytes.length / 16) }, (_, i) => {
    const row = bytes.slice(i * 16, i * 16 + 16);
    const pairs = toHex(row).match(/.{1,4}/g)!.join(' ');
    return `${(i * 16).toString(16).padStart(8, '0')}: ${pairs.padEnd(39)}  ${Array.from(row, printable).join('')}`;
  });
}

/** Runs of four or more readable characters, like the Unix command. */
export const readableRuns = (bytes: Uint8Array) => latin1(bytes).match(/[\x20-\x7e]{4,}/g) ?? [];

export function rotate(text: string, by: number): string {
  const step = ((by % 26) + 26) % 26;
  return text.replace(/[a-z]/gi, (c) => {
    const base = c <= 'Z' ? 65 : 97;
    return String.fromCharCode(((c.charCodeAt(0) - base + step) % 26) + base);
  });
}

export function vigenereDecode(text: string, key: string): string {
  const shifts = Array.from(key.toLowerCase().replace(/[^a-z]/g, ''), (c) => c.charCodeAt(0) - 97);
  let i = 0;
  return shifts.length ? text.replace(/[a-z]/gi, (c) => rotate(c, -shifts[i++ % shifts.length]!)) : text;
}

export const xorWith = (bytes: Uint8Array, key: Uint8Array) => bytes.map((b, i) => b ^ key[i % key.length]!);

/** Numbers to characters: groups of eight 0/1, else hexadecimal when a letter appears, else decimal. */
export function numbersToText(text: string): string | null {
  const parts = text.trim().split(/[\s,]+/);
  const base = parts.every((p) => /^[01]{8}$/.test(p)) ? 2 : parts.some((p) => /[a-f]/i.test(p)) ? 16 : 10;
  const codes = parts.map((p) => (/^[0-9a-f]+$/i.test(p) ? parseInt(p, base) : NaN));
  return codes.some((c) => !(c >= 0 && c < 256)) ? null : show(Uint8Array.from(codes));
}

/** `a-z` style sets, as in tr. */
function expandSet(set: string): string[] {
  return Array.from(
    set.replace(/(.)-(.)/g, (_, a: string, b: string) => {
      const [from, to] = [a.charCodeAt(0), b.charCodeAt(0)];
      return to >= from && to - from < 256 ? latin1(Uint8Array.from({ length: to - from + 1 }, (_x, i) => from + i)) : a + b;
    })
  );
}
export function translate(text: string, from: string, to: string | null): string {
  const a = expandSet(from);
  if (to === null) return Array.from(text).filter((c) => !a.includes(c)).join('');
  const b = expandSet(to);
  return Array.from(text, (c) => (a.includes(c) ? (b[a.lastIndexOf(c)] ?? b.at(-1) ?? c) : c)).join('');
}

export const sha256Hex = (bytes: Uint8Array) => toHex(sha256(bytes));
