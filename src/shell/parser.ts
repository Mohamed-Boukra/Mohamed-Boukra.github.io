export interface ParsedCommand {
  raw: string;
  cmd: string;
  args: string[];
  flags: Record<string, string | boolean>;
}

export function tokenize(input: string): string[] {
  const tokens: string[] = [];
  let current = '';
  let quote: '"' | "'" | null = null;

  for (let i = 0; i < input.length; i++) {
    const ch = input.charAt(i);
    if (quote) {
      if (ch === quote) {
        quote = null;
      } else {
        current += ch;
      }
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      continue;
    }
    if (/\s/.test(ch)) {
      if (current.length > 0) {
        tokens.push(current);
        current = '';
      }
      continue;
    }
    current += ch;
  }

  if (current.length > 0) {
    tokens.push(current);
  }
  return tokens;
}

/** Options that take a value. Everything else is a switch, so `ls -l projects` keeps its argument. */
const VALUE_OPTIONS: Record<string, readonly string[]> = {
  head: ['n'],
  tail: ['n'],
  find: ['name'],
  cv: ['lang'],
  strings: ['n'],
};
/** Commands whose single-dash options are whole words (`find -name x`). */
const WORD_OPTIONS = new Set(['find']);

export function parseCommand(input: string): ParsedCommand {
  const raw = input.trim();
  const tokens = tokenize(raw);
  const cmd = (tokens[0] ?? '').toLowerCase();
  const takesValue = VALUE_OPTIONS[cmd] ?? [];
  const args: string[] = [];
  const flags: Record<string, string | boolean> = {};

  for (let i = 1; i < tokens.length; i++) {
    const tok = tokens[i]!;
    if (!tok.startsWith('-') || tok === '-') {
      args.push(tok);
      continue;
    }
    const isLong = tok.startsWith('--');
    const body = tok.slice(isLong ? 2 : 1);
    const eq = body.indexOf('=');
    if (isLong && eq !== -1) {
      flags[body.slice(0, eq)] = body.slice(eq + 1);
    } else if (isLong || WORD_OPTIONS.has(cmd)) {
      const hasValue = takesValue.includes(body) && tokens[i + 1] !== undefined;
      flags[body] = hasValue ? tokens[++i]! : true;
    } else if (takesValue.includes('n') && /^n?\d+$/.test(body)) {
      flags['n'] = body.replace('n', ''); // -5 and -n5
    } else {
      for (const ch of body) {
        const hasValue = takesValue.includes(ch) && body.endsWith(ch) && tokens[i + 1] !== undefined;
        flags[ch] = hasValue ? tokens[++i]! : true;
      }
    }
  }

  return { raw, cmd, args, flags };
}

/** Splits on an operator (`|`, `&&`, `;`) but never inside quotes. */
export function splitOutsideQuotes(input: string, operators: readonly string[]): Array<{ text: string; op: string }> {
  const out: Array<{ text: string; op: string }> = [];
  let quote = '';
  let text = '';
  let op = '';
  for (let i = 0; i < input.length; i++) {
    const ch = input.charAt(i);
    if (quote) {
      if (ch === quote) quote = '';
    } else if (ch === '"' || ch === "'") {
      quote = ch;
    } else {
      const found = operators.find((o) => input.startsWith(o, i));
      if (found) {
        out.push({ text: text.trim(), op });
        op = found;
        text = '';
        i += found.length - 1;
        continue;
      }
    }
    text += ch;
  }
  out.push({ text: text.trim(), op });
  return out;
}

export function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp: number[] = Array.from({ length: n + 1 }, (_, j) => j);

  for (let i = 1; i <= m; i++) {
    let prev = i - 1;
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const temp = dp[j]!;
      if (a.charCodeAt(i - 1) === b.charCodeAt(j - 1)) {
        dp[j] = prev;
      } else {
        dp[j] = 1 + Math.min(prev, dp[j]!, dp[j - 1]!);
      }
      prev = temp;
    }
  }
  return dp[n]!;
}

export function findNearestCommand(input: string, candidates: string[]): string | null {
  let best: string | null = null;
  let bestDist = Infinity;
  for (const c of candidates) {
    const d = levenshtein(input, c);
    if (d < bestDist) {
      bestDist = d;
      best = c;
    }
  }
  return bestDist <= Math.max(1, Math.floor(input.length / 2.5)) ? best : null;
}
