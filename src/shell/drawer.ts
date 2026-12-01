import {
  createCommandRegistry,
  executeCommand,
  completeShellInput,
  type OutputLine,
  type ShellContext,
} from './commands';

const HISTORY_KEY = 'mohamed_shell_history_v1';

function loadHistory(): string[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string').slice(-50) : [];
  } catch {
    return [];
  }
}

function saveHistory(history: string[]): void {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(-50)));
  } catch {
    // ignore storage failures
  }
}

export interface ShellController {
  open: () => void;
  close: () => void;
  toggle: () => void;
  isOpen: () => boolean;
  runCommand: (cmd: string) => Promise<void>;
}

export function mountShellDrawer(ctx: ShellContext): ShellController {
  ctx.state.history = loadHistory();
  const registry = createCommandRegistry();

  const drawer = document.createElement('section');
  drawer.id = 'cli-drawer';
  drawer.className = 'cli-drawer';
  drawer.setAttribute('aria-label', 'Interactive shell');
  drawer.hidden = true;
  drawer.dataset.open = 'false';

  const logEl = document.createElement('div');
  logEl.className = 'cli-log';
  logEl.setAttribute('role', 'log');
  logEl.setAttribute('aria-live', 'polite');

  const inputRow = document.createElement('div');
  inputRow.className = 'cli-input-row';

  const promptSpan = document.createElement('span');
  promptSpan.className = 'cli-prompt';
  promptSpan.textContent = ctx.ui.shell.prompt;

  const input = document.createElement('input');
  input.id = 'cli-input';
  input.type = 'text';
  input.className = 'cli-input';
  input.setAttribute('aria-label', ctx.ui.shell.inputLabel);
  input.setAttribute('autocapitalize', 'off');
  input.setAttribute('autocorrect', 'off');
  input.setAttribute('spellcheck', 'false');
  input.setAttribute('inputmode', 'text');

  inputRow.append(promptSpan, input);

  const pillsRow = document.createElement('div');
  pillsRow.className = 'cli-pills';
  const pillCommands = ['ls', 'competitions', 'projects', 'cv', 'contact', 'gui'];
  for (const cmd of pillCommands) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cli-pill';
    btn.textContent = `[ ${cmd} ]`;
    btn.addEventListener('click', () => {
      void runCommand(cmd);
      input.focus();
    });
    pillsRow.appendChild(btn);
  }

  drawer.append(logEl, inputRow, pillsRow);
  document.body.appendChild(drawer);

  let openState = false;
  let historyIdx = ctx.state.history.length;
  let skipStream = false;

  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const appendLineEl = (tokens: OutputLine): void => {
    const lineDiv = document.createElement('div');
    lineDiv.className = 'cli-line';
    for (const tok of tokens) {
      if (tok.action?.type === 'run') {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cli-token-btn';
        btn.textContent = tok.text;
        const cmdToRun = tok.action.command;
        btn.addEventListener('click', () => {
          void runCommand(cmdToRun);
        });
        lineDiv.appendChild(btn);
      } else if (tok.action?.type === 'url') {
        const a = document.createElement('a');
        a.className = 'cli-token-link';
        a.href = tok.action.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.textContent = tok.text;
        lineDiv.appendChild(a);
      } else {
        const span = document.createElement('span');
        span.className = `cli-tok-${tok.kind ?? 'normal'}`;
        span.textContent = tok.text;
        lineDiv.appendChild(span);
      }
    }
    logEl.appendChild(lineDiv);
    logEl.scrollTop = logEl.scrollHeight;
  };

  const streamLines = async (lines: OutputLine[]): Promise<void> => {
    if (lines.length === 0) return;
    if (prefersReducedMotion() || lines.length <= 2) {
      for (const l of lines) appendLineEl(l);
      return;
    }
    skipStream = false;
    const onSkip = () => {
      skipStream = true;
    };
    window.addEventListener('keydown', onSkip, { once: true });
    for (const l of lines) {
      appendLineEl(l);
      if (!skipStream) {
        const charCount = l.reduce((acc, t) => acc + t.text.length, 0);
        const delay = Math.min(45, Math.max(8, Math.round((charCount / 400) * 1000)));
        await new Promise((r) => setTimeout(r, delay));
      }
    }
    window.removeEventListener('keydown', onSkip);
  };

  ctx.actions.clearOutput = () => {
    logEl.replaceChildren();
  };

  // Welcome line
  appendLineEl([{ text: ctx.ui.shell.welcome, kind: 'muted' }]);

  const updateStatusMode = (isShell: boolean) => {
    const modeEl = document.getElementById('status-mode');
    if (modeEl) {
      modeEl.textContent = isShell ? (modeEl.dataset.shell ?? '-- SHELL --') : (modeEl.dataset.gui ?? '-- GUI --');
    }
    const toggleBtn = document.getElementById('mode-toggle');
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-pressed', isShell ? 'true' : 'false');
      toggleBtn.textContent = isShell
        ? (toggleBtn.dataset.guiLabel ?? '⊞ GUI')
        : (toggleBtn.dataset.cliLabel ?? '>_ CLI');
    }
  };

  const open = () => {
    if (openState) return;
    openState = true;
    drawer.hidden = false;
    requestAnimationFrame(() => {
      drawer.dataset.open = 'true';
    });
    updateStatusMode(true);
    try {
      sessionStorage.setItem('shellOpen', '1');
    } catch {
      // ignore
    }
    setTimeout(() => input.focus(), 40);
  };

  const close = () => {
    if (!openState) return;
    openState = false;
    drawer.dataset.open = 'false';
    updateStatusMode(false);
    try {
      sessionStorage.setItem('shellOpen', '0');
    } catch {
      // ignore
    }
    const onEnd = () => {
      if (!openState) drawer.hidden = true;
    };
    if (prefersReducedMotion()) {
      drawer.hidden = true;
    } else {
      setTimeout(onEnd, 190);
    }
  };

  ctx.actions.closeShell = close;

  const runCommand = async (raw: string): Promise<void> => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    appendLineEl([
      { text: `${ctx.ui.shell.prompt} `, kind: 'cmd' },
      { text: trimmed, kind: 'normal' },
    ]);
    if (ctx.state.history[ctx.state.history.length - 1] !== trimmed) {
      ctx.state.history.push(trimmed);
      saveHistory(ctx.state.history);
    }
    historyIdx = ctx.state.history.length;

    const result = await executeCommand(trimmed, registry, ctx);
    if (!result.clear) {
      await streamLines(result.lines);
    }
    promptSpan.textContent = ctx.state.cwd === '~'
      ? ctx.ui.shell.prompt
      : `guest@mohamed:${ctx.state.cwd}$`;
  };

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const val = input.value;
      input.value = '';
      void runCommand(val);
      return;
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (historyIdx > 0) {
        historyIdx--;
        input.value = ctx.state.history[historyIdx] ?? '';
      }
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx < ctx.state.history.length - 1) {
        historyIdx++;
        input.value = ctx.state.history[historyIdx] ?? '';
      } else {
        historyIdx = ctx.state.history.length;
        input.value = '';
      }
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      const matches = completeShellInput(input.value, registry, ctx);
      if (matches.length === 1) {
        const parts = input.value.split(/\s+/);
        if (/\s$/.test(input.value)) {
          input.value = `${input.value}${matches[0]}`;
        } else {
          parts[parts.length - 1] = matches[0]!;
          input.value = parts.join(' ');
        }
      } else if (matches.length > 1) {
        appendLineEl([{ text: matches.join('  '), kind: 'muted' }]);
      }
      return;
    }
    if (e.ctrlKey && e.key.toLowerCase() === 'l') {
      e.preventDefault();
      ctx.actions.clearOutput();
      return;
    }
    if (e.ctrlKey && e.key.toLowerCase() === 'c') {
      e.preventDefault();
      appendLineEl([
        { text: `${ctx.ui.shell.prompt} ${input.value}^C`, kind: 'muted' },
      ]);
      input.value = '';
    }
  });

  return {
    open,
    close,
    toggle: () => (openState ? close() : open()),
    isOpen: () => openState,
    runCommand,
  };
}
