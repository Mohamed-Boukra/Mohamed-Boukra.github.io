/** Small ANSI helpers shared by the commands and the runtime. */
const ESC = String.fromCharCode(27);
const SEQUENCE = new RegExp(`(${ESC}\\[[0-9;]*m|${ESC}\\]8;;[^${ESC}]*${ESC}\\\\)`, 'g');

const sgr = (code: number) => (text: string) => `${ESC}[${code}m${text}${ESC}[0m`;
export const bold = sgr(1);
export const dim = sgr(90);
export const accent = sgr(31);
export const green = sgr(32);
export const blue = sgr(34);

/** Clickable text (OSC 8). The runtime only follows https, mailto and same-site links. */
export const link = (url: string, text = url) => `${ESC}]8;;${url}${ESC}\\${blue(text)}${ESC}]8;;${ESC}\\`;

export const stripAnsi = (text: string) => text.replace(SEQUENCE, '');
export const width = (text: string) => Array.from(stripAnsi(text)).length;
export const pad = (text: string, size: number) => text + ' '.repeat(Math.max(0, size - width(text)));

/** Wraps on spaces and keeps the indentation (or the label column) of the first line, so narrow screens stay readable. */
export function wrap(text: string, cols: number): string[] {
  if (width(text) <= cols) return [text];
  const lead = /^(\S+ {2,}| *(?:- )?)/.exec(stripAnsi(text))?.[1]?.length ?? 0;
  const indent = ' '.repeat(Math.min(lead, Math.floor(cols / 2)));
  const out: string[] = [];
  let line = '';
  let lineLen = 0;
  let gap = '';
  let word = '';
  let wordLen = 0;

  const flush = () => {
    if (!word) return;
    if (wordLen > 0 && lineLen > indent.length && lineLen + gap.length + wordLen > cols) {
      out.push(line);
      line = indent + word;
      lineLen = indent.length + wordLen;
    } else {
      line += gap + word;
      lineLen += gap.length + wordLen;
    }
    gap = '';
    word = '';
    wordLen = 0;
  };

  for (const part of text.split(SEQUENCE)) {
    if (part.startsWith(ESC)) {
      word += part;
      continue;
    }
    for (const chunk of part.match(/ +|[^ ]+/g) ?? []) {
      if (chunk.startsWith(' ')) {
        flush();
        gap += chunk;
      } else {
        word += chunk;
        wordLen += Array.from(chunk).length;
      }
    }
  }
  flush();
  out.push(line);
  return out;
}
