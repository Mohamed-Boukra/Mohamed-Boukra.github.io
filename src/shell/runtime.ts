import '@xterm/xterm/css/xterm.css';
import '@fontsource/ubuntu-mono/latin-400.css';
import '@fontsource/ubuntu-mono/latin-700.css';
import { Terminal } from '@xterm/xterm';
import { FitAddon } from '@xterm/addon-fit';
import { getTheme, setBodyScrollLock, setTheme, type Locale } from '../scripts/app';
import { playUiClick } from '../scripts/sound';
import { completeInput, executeCommand, type TerminalContext } from './commands';
import { dim, wrap } from './ansi';
import { buildCtfDir, createCtf, type Challenge } from './ctf';
import { strings } from './strings';
import { buildVirtualFs, getNodeAt, HOME_DIR, type TerminalPayload } from './vfs';

const HISTORY_KEY = 'terminalHistory';
const FIRST_STEPS = ['ctf', 'help', 'timeline', 'projects', 'certs', './head'];
/** Commands that need the challenge data. */
const GAME = /(^|[|;&]\s*)(ctf|flag|hint|dossier)\b|\bctf\b/;

function loadHistory(): string[] {
  try {
    const saved: unknown = JSON.parse(sessionStorage.getItem(HISTORY_KEY) ?? '[]');
    return Array.isArray(saved) ? saved.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export async function initShellRuntime(lang: Locale): Promise<void> {
  const data = document.getElementById('portfolio-data')?.textContent;
  const drawer = document.getElementById('terminal-drawer');
  const mount = document.getElementById('xterm-mount');
  const suggest = document.getElementById('terminal-suggest');
  if (!data || !drawer || !mount || !suggest) return;

  const t = strings[lang];
  const payload = JSON.parse(data) as TerminalPayload;
  const toggle = document.getElementById('terminal-toggle');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isPhone = () => window.innerWidth <= 768;
  const isTouch = window.matchMedia('(pointer: coarse)').matches;

  // xterm measures the font once when it opens, so the font has to be there first
  await Promise.allSettled([document.fonts.load('16px "Ubuntu Mono"'), document.fonts.load('bold 16px "Ubuntu Mono"')]);

  const css = getComputedStyle(document.documentElement);
  const token = (name: string) => css.getPropertyValue(name).trim();
  const term = new Terminal({
    cursorBlink: !reducedMotion,
    fontFamily: '"Ubuntu Mono", ui-monospace, Consolas, monospace',
    fontSize: isPhone() ? 15 : 17,
    lineHeight: 1.2,
    scrollback: 2000,
    screenReaderMode: true,
    linkHandler: {
      allowNonHttpProtocols: true,
      activate: (_event, uri) => openUrl(uri),
    },
    theme: {
      background: token('--term-bg'),
      foreground: token('--term-text'),
      cursor: token('--term-accent'),
      cursorAccent: token('--term-bg'),
      selectionBackground: '#3B418A',
      red: token('--term-accent'),
      green: '#7FD8BE',
      blue: token('--term-link'),
      brightBlack: token('--term-muted'),
    },
  });
  const fit = new FitAddon();
  term.loadAddon(fit);

  let cwd = HOME_DIR;
  const history = loadHistory();
  let histIdx = history.length;
  let draft = '';
  let line = '';
  let cursor = 0;
  let cursorRow = 0;
  let stopHead: (() => void) | null = null;
  let isOpen = false;
  let locked = false;
  let ready = false;

  // ---- Line editor: redraws prompt and input as a block, also over several rows ----
  const promptText = () => `${cwd === HOME_DIR ? '~' : cwd.replace(`${HOME_DIR}/`, '~/')} $ `;
  const styledPrompt = () => `\x1b[34m${promptText().slice(0, -2)}\x1b[31m$\x1b[0m `;

  const render = () => {
    const cols = term.cols;
    const total = promptText().length + line.length;
    const target = promptText().length + cursor;
    const endRow = Math.floor(total / cols);
    const row = Math.floor(target / cols);
    let out = cursorRow > 0 ? `\x1b[${cursorRow}A` : '';
    out += `\r\x1b[J${styledPrompt()}${line}`;
    if (total % cols === 0) out += '\r\n';
    if (endRow > row) out += `\x1b[${endRow - row}A`;
    out += '\r';
    if (target % cols > 0) out += `\x1b[${target % cols}C`;
    cursorRow = row;
    term.write(out);
  };
  const setLine = (next: string, at = next.length) => {
    line = next;
    cursor = at;
    render();
  };
  const newPrompt = () => {
    line = '';
    cursor = 0;
    cursorRow = 0;
    histIdx = history.length;
    render();
  };
  const leaveInput = () => {
    const endRow = Math.floor((promptText().length + line.length) / term.cols);
    term.write(`${endRow > cursorRow ? `\x1b[${endRow - cursorRow}B` : ''}\r\n`);
  };
  const print = (lines: string[]) => {
    for (const l of lines) for (const part of wrap(l, term.cols)) term.write(`${part}\r\n`);
  };

  // ---- Suggestions ----
  const showSuggestions = (commands: string[]) => {
    suggest.replaceChildren(
      ...commands.map((c) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = c;
        btn.addEventListener('click', () => {
          stopHead?.();
          setLine(c);
          submit();
          if (!isTouch && isOpen) term.focus();
        });
        return btn;
      })
    );
    suggest.scrollLeft = 0;
  };

  // ---- Actions the commands can take on the page ----
  function openUrl(url: string) {
    if (url.startsWith('mailto:')) window.location.href = url;
    else if (/^(https:\/\/|\/(?!\/))/.test(url)) window.open(url, '_blank', 'noopener');
  }

  const resize = () => {
    if (!isOpen) return;
    const vv = window.visualViewport;
    // Phones: stay above the on-screen keyboard
    if (vv && isPhone()) drawer.style.setProperty('--term-h', `${Math.round(vv.height)}px`);
    fit.fit();
  };

  const open = () => {
    if (isOpen) return;
    isOpen = true;
    drawer.hidden = false;
    toggle?.setAttribute('aria-expanded', 'true');
    locked = isPhone();
    if (locked) setBodyScrollLock(true);
    if (!term.element) {
      showSuggestions(FIRST_STEPS); // before measuring: the row takes height
      term.open(mount);
      resize();
      print(['', ...executeCommand('neofetch', ctx).lines, '', dim(t.motd), '']);
      ready = true;
      newPrompt();
      void loadGame();
    } else {
      resize();
      term.scrollToBottom();
    }
    if (!isTouch) term.focus();
  };

  const close = () => {
    if (!isOpen) return;
    stopHead?.();
    isOpen = false;
    drawer.hidden = true;
    toggle?.setAttribute('aria-expanded', 'false');
    if (locked) setBodyScrollLock(false);
    locked = false;
    toggle?.focus({ preventScroll: true });
  };

  const startHead = async () => {
    print([t.headLoading]);
    let running = true;
    let timer = 0;
    stopHead = () => {
      running = false;
      window.clearInterval(timer);
      stopHead = null;
      term.write('\x1b[?25h\r\n');
      newPrompt();
    };
    try {
      const { createAsciiHead } = await import('./asciiHead');
      const frame = await createAsciiHead();
      if (!running) return;
      const cols = Math.min(78, term.cols - 1);
      const rows = Math.min(34, Math.max(12, term.rows - 2));
      let angle = -0.5;
      term.write('\x1b[2J\x1b[?25l');
      const draw = () => {
        term.write(`\x1b[H${frame(angle, cols, rows).join('\x1b[K\r\n')}\r\n`);
        angle += 0.07;
      };
      draw();
      if (reducedMotion) stopHead();
      else timer = window.setInterval(draw, 60);
    } catch {
      print([t.headFailed]);
      stopHead?.();
    }
  };

  const ctx: TerminalContext = {
    payload,
    vfs: buildVirtualFs(payload),
    get cwd() {
      return cwd;
    },
    get cols() {
      return term.cols;
    },
    history,
    aliases: new Map([
      ['ll', 'ls -l'],
      ['la', 'ls -a'],
    ]),
    setCwd: (next) => {
      cwd = next;
    },
    setTheme,
    getTheme,
    switchLang: (next) => {
      try {
        localStorage.setItem('lang', next);
      } catch {
        // ignore
      }
      window.location.href = `/${next}/`;
    },
    clear: () => term.write('\x1b[2J\x1b[3J\x1b[H'),
    close,
    openUrl,
    goTo: (id) => {
      if (isPhone()) close();
      document.getElementById(id)?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    },
    startHead: () => void startHead(),
    ctf: null,
    download: (name, bytes) => {
      const url = URL.createObjectURL(new Blob([bytes as BlobPart]));
      const a = document.createElement('a');
      a.href = url;
      a.download = name;
      a.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 10000);
    },
  };

  // The game data is larger than the terminal, so it arrives on its own
  let game: Promise<void> | null = null;
  const loadGame = () =>
    (game ??= import('../data/ctf/challenges.json')
      .then((m) => {
        const challenges = m.default as Challenge[];
        ctx.ctf = createCtf(challenges);
        const home = getNodeAt(ctx.vfs, HOME_DIR);
        home?.children?.set('ctf', buildCtfDir(challenges, lang));
      })
      .catch(() => {
        game = null; // try again on the next command
      }));
  let busy = false;

  function submit() {
    const command = line.trim();
    if (busy) return;
    leaveInput();
    if (command) {
      if (history.at(-1) !== command) history.push(command);
      if (history.length > 100) history.shift();
      try {
        sessionStorage.setItem(HISTORY_KEY, JSON.stringify(history));
      } catch {
        // ignore
      }
      if (!ctx.ctf && GAME.test(command)) {
        print([dim(t.ctf.loading)]);
        busy = true;
        void loadGame().then(() => {
          busy = false;
          finish(command);
        });
        return;
      }
    }
    finish(command);
  }

  function finish(command: string) {
    if (command) {
      const res = executeCommand(command, ctx);
      print(res.isError ? res.lines.map((l) => `\x1b[31m${l}\x1b[0m`) : res.lines);
      showSuggestions(res.next ?? (cwd.startsWith(`${HOME_DIR}/ctf/`) ? ['hint', 'ls', 'ctf list', 'ctf', 'help'] : FIRST_STEPS));
    }
    if (!stopHead) newPrompt();
  }

  const recall = (step: -1 | 1) => {
    if (histIdx === history.length) draft = line;
    const next = Math.min(history.length, Math.max(0, histIdx + step));
    if (next === histIdx) return;
    histIdx = next;
    setLine(history[histIdx] ?? draft);
  };
  const complete = () => {
    const res = completeInput(line.slice(0, cursor), ctx);
    if (res.options.length) {
      leaveInput();
      print([res.options.join('  ')]);
      cursorRow = 0;
    }
    setLine(res.line + line.slice(cursor), res.line.length);
  };
  const cancel = () => {
    if (stopHead) return stopHead();
    leaveInput();
    newPrompt();
  };
  const wordStart = () => line.slice(0, cursor).replace(/\S+\s*$/, '').length;

  const KEYS: Record<string, () => void> = {
    '\r': submit,
    '\x7f': () => cursor > 0 && setLine(line.slice(0, cursor - 1) + line.slice(cursor), cursor - 1),
    '\x1b[3~': () => setLine(line.slice(0, cursor) + line.slice(cursor + 1), cursor),
    '\t': complete,
    '\x1b[A': () => recall(-1),
    '\x1b[B': () => recall(1),
    '\x1b[C': () => setLine(line, Math.min(line.length, cursor + 1)),
    '\x1b[D': () => setLine(line, Math.max(0, cursor - 1)),
    '\x1b[H': () => setLine(line, 0),
    '\x1b[F': () => setLine(line),
    '\x01': () => setLine(line, 0),
    '\x05': () => setLine(line),
    '\x15': () => setLine(line.slice(cursor), 0),
    '\x0b': () => setLine(line.slice(0, cursor)),
    '\x17': () => {
      const at = wordStart();
      setLine(line.slice(0, at) + line.slice(cursor), at);
    },
    '\x03': cancel,
    '\x0c': () => {
      ctx.clear();
      cursorRow = 0;
      render();
    },
    '\x12': () => {
      const match = [...history].reverse().find((h) => h !== line && h.includes(line));
      if (match) setLine(match);
    },
    '\x1b': close,
  };

  term.onData((input) => {
    if (busy) return;
    playUiClick(560, 0.018);
    if (stopHead) {
      if (['q', 'Q', '\x03', '\x1b'].includes(input)) stopHead();
      return;
    }
    const key = KEYS[input];
    if (key) return void key();
    if (input.startsWith('\x1b')) return;
    // Typed or pasted text: one line, printable characters only
    const text = Array.from(input.replace(/[\r\n\t]+/g, ' ')).filter((ch) => ch >= ' ').join('');
    if (text) setLine(line.slice(0, cursor) + text + line.slice(cursor), cursor + text.length);
  });

  // Tab completes while there is something to complete, and moves focus on an empty line
  term.attachCustomKeyEventHandler((e) => !(e.key === 'Tab' && (e.shiftKey || line === '')));

  const touchKeys: Record<string, () => void> = { tab: complete, up: () => recall(-1), down: () => recall(1), ctrlc: cancel };
  drawer.querySelectorAll<HTMLButtonElement>('[data-term-key]').forEach((btn) => {
    btn.addEventListener('pointerdown', (e) => e.preventDefault()); // keep the keyboard open
    btn.addEventListener('click', () => {
      const key = btn.dataset.termKey ?? '';
      if (stopHead && key !== 'ctrlc') return;
      touchKeys[key]?.();
    });
  });

  document.getElementById('terminal-close')?.addEventListener('click', close);
  drawer.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !mount.contains(e.target as Node)) close();
  });
  term.onResize(() => {
    if (ready && !stopHead && !busy) render();
  });
  window.addEventListener('resize', resize);
  window.visualViewport?.addEventListener('resize', resize);
  window.addEventListener('portfolio:terminal-toggle', () => (isOpen ? close() : open()));
  window.addEventListener('portfolio:terminal-run', (e) => {
    open();
    if (busy || stopHead) return;
    setLine((e as CustomEvent<string>).detail);
    submit();
  });
}
