import { completeShellInput, executeCommand, type TerminalContext } from './commands';

export function mountTerminalDrawer(ctx: TerminalContext): { open: () => void; close: () => void } {
  const drawer = document.getElementById('terminal-drawer');
  const log = document.getElementById('terminal-log');
  const form = document.getElementById('terminal-form') as HTMLFormElement | null;
  const input = document.getElementById('terminal-input') as HTMLInputElement | null;
  const closeBtn = document.getElementById('terminal-close');
  const toggleBtn = document.getElementById('terminal-toggle');
  if (!drawer || !log || !form || !input) {
    return { open: () => {}, close: () => {} };
  }

  const history: string[] = [];
  let histIdx = 0;

  const appendEntry = (cmdText: string | null, lines: string[], isError = false) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'term-entry';
    if (cmdText !== null) {
      const cmdEl = document.createElement('div');
      cmdEl.className = 'term-cmd-line';
      cmdEl.textContent = `${ctx.payload.ui.terminal.prompt} ${cmdText}`;
      wrapper.appendChild(cmdEl);
    }
    if (lines.length > 0) {
      const outEl = document.createElement('div');
      if (isError) outEl.className = 'term-err';
      outEl.textContent = lines.join('\n');
      wrapper.appendChild(outEl);
    }
    log.appendChild(wrapper);
    log.scrollTop = log.scrollHeight;
  };

  if (log.children.length === 0) {
    appendEntry(null, [ctx.payload.ui.terminal.welcome]);
  }

  const run = async (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    history.push(trimmed);
    histIdx = history.length;
    const res = await executeCommand(trimmed, ctx);
    if (trimmed.toLowerCase() !== 'clear' && trimmed.toLowerCase() !== 'exit') {
      appendEntry(trimmed, res.lines, res.isError);
    }
  };

  const open = () => {
    drawer.hidden = false;
    toggleBtn?.setAttribute('aria-expanded', 'true');
    input.focus();
  };

  const close = () => {
    drawer.hidden = true;
    toggleBtn?.setAttribute('aria-expanded', 'false');
    toggleBtn?.focus();
  };

  closeBtn?.addEventListener('click', close);

  document.querySelectorAll<HTMLButtonElement>('[data-term-cmd]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const cmd = chip.getAttribute('data-term-cmd');
      if (cmd) void run(cmd);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = input.value;
    input.value = '';
    void run(val);
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      close();
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      const completed = completeShellInput(input.value);
      if (completed) input.value = completed;
      return;
    }
    if (e.key === 'ArrowUp') {
      if (histIdx > 0) {
        histIdx--;
        input.value = history[histIdx] ?? '';
      }
      e.preventDefault();
    } else if (e.key === 'ArrowDown') {
      if (histIdx < history.length - 1) {
        histIdx++;
        input.value = history[histIdx] ?? '';
      } else {
        histIdx = history.length;
        input.value = '';
      }
      e.preventDefault();
    } else if (e.ctrlKey && e.key.toLowerCase() === 'l') {
      e.preventDefault();
      ctx.clear();
    }
  });

  return { open, close };
}
