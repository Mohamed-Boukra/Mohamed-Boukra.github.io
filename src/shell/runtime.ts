import '@xterm/xterm/css/xterm.css';
import '@fontsource/ubuntu-mono';
import { Terminal } from '@xterm/xterm';
import { FitAddon } from '@xterm/addon-fit';
import { getTheme, setTheme, type Locale } from '../scripts/app';
import { completeShellInput, executeCommand, type TerminalContext } from './commands';
import { buildVirtualFs, type TerminalPayload } from './vfs';

export function initShellRuntime(_lang: Locale): void {
  const el = document.getElementById('portfolio-data');
  const drawer = document.getElementById('terminal-drawer');
  const mount = document.getElementById('xterm-mount');
  if (!el?.textContent || !drawer || !mount) return;

  const payload = JSON.parse(el.textContent) as TerminalPayload;
  const vfs = buildVirtualFs(payload);
  let cwd = '/';
  const history: string[] = [];
  let histIdx = 0;
  let line = '';
  let sshPlayed = false;

  const term = new Terminal({
    cursorBlink: true,
    cursorStyle: 'block',
    fontFamily: '"Ubuntu Mono", ui-monospace, monospace',
    fontSize: 15,
    lineHeight: 1.35,
    theme: {
      background: '#0C0C0C',
      foreground: '#CCCCCC',
      cursor: '#CCCCCC',
      green: '#4ADE80',
      blue: '#60A5FA',
      red: '#F87171',
      yellow: '#FACC15',
      magenta: '#C084FC',
    },
  });

  const fitAddon = new FitAddon();
  term.loadAddon(fitAddon);
  term.open(mount);

  const writePrompt = () => {
    const dir = cwd === '/' ? '~' : cwd;
    term.write(`\r\n\x1b[32mguest@mohamed\x1b[0m:\x1b[34m${dir}\x1b[0m$ `);
  };

  const ctx: TerminalContext = {
    payload,
    vfs,
    get cwd() {
      return cwd;
    },
    history,
    setCwd: (next) => {
      cwd = next;
    },
    setTheme,
    getTheme,
    switchLang: (nextLang) => {
      try {
        localStorage.setItem('lang', nextLang);
      } catch {
        // ignore
      }
      window.location.href = `/${nextLang}/${window.location.hash}`;
    },
    clear: () => {
      term.clear();
    },
    close: () => {
      drawer.hidden = true;
      document.getElementById('terminal-toggle')?.setAttribute('aria-expanded', 'false');
      document.getElementById('terminal-toggle')?.focus();
    },
    copyText: async (text) => {
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        // ignore
      }
    },
    openUrl: (url) => {
      window.open(url, '_blank', 'noopener');
    },
    openContact: () => {
      ctx.close();
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    },
  };

  const runLine = async (cmdText: string) => {
    const trimmed = cmdText.trim();
    if (!trimmed) {
      writePrompt();
      return;
    }
    history.push(trimmed);
    histIdx = history.length;
    const res = await executeCommand(trimmed, ctx);
    for (const outLine of res.lines) {
      const colored = res.isError ? `\x1b[31m${outLine}\x1b[0m` : outLine;
      term.writeln(colored);
    }
    if (!drawer.hidden) writePrompt();
  };

  const playSshIntro = () => {
    if (sshPlayed) return;
    sshPlayed = true;
    const lines = [
      'ssh guest@mohamedboukra',
      'Connected to mohamedboukra.cv (ENSIA · Algiers).',
      'Welcome to Mohamed Boukra Portfolio Shell. Type "help" for commands, "exit" to return.',
      `Last login: ${new Date().toUTCString()}`,
    ];
    let idx = 0;
    const timer = window.setInterval(() => {
      if (idx < lines.length) {
        term.writeln(lines[idx++]!);
      } else {
        window.clearInterval(timer);
        writePrompt();
      }
    }, 110);

    // Skippable on any key
    const skip = () => {
      window.clearInterval(timer);
      while (idx < lines.length) term.writeln(lines[idx++]!);
      writePrompt();
    };
    const disp = term.onKey(() => {
      if (idx < lines.length) skip();
      disp.dispose();
    });
  };

  term.onData((data) => {
    if (data === '\r') {
      term.write('\r\n');
      const cur = line;
      line = '';
      void runLine(cur);
    } else if (data === '\u007f') {
      if (line.length > 0) {
        line = line.slice(0, -1);
        term.write('\b \b');
      }
    } else if (data === '\t') {
      const comp = completeShellInput(line);
      if (comp && comp.length > line.length) {
        const rest = comp.slice(line.length);
        line = comp;
        term.write(rest);
      }
    } else if (data === '\u0003') {
      // Ctrl+C
      line = '';
      term.write('^C');
      writePrompt();
    } else if (data === '\u000c') {
      // Ctrl+L
      term.clear();
      writePrompt();
      term.write(line);
    } else if (data === '\u0012') {
      // Ctrl+R quick reverse search
      const match = [...history].reverse().find((h) => !line || h.includes(line));
      if (match) {
        term.write('\r\x1b[K');
        const dir = cwd === '/' ? '~' : cwd;
        term.write(`\x1b[32mguest@mohamed\x1b[0m:\x1b[34m${dir}\x1b[0m$ ${match}`);
        line = match;
      }
    } else if (data === '\x1b[A') {
      // Up
      if (histIdx > 0) {
        histIdx--;
        const next = history[histIdx] ?? '';
        term.write('\r\x1b[K');
        const dir = cwd === '/' ? '~' : cwd;
        term.write(`\x1b[32mguest@mohamed\x1b[0m:\x1b[34m${dir}\x1b[0m$ ${next}`);
        line = next;
      }
    } else if (data === '\x1b[B') {
      // Down
      if (histIdx < history.length - 1) {
        histIdx++;
        const next = history[histIdx] ?? '';
        term.write('\r\x1b[K');
        const dir = cwd === '/' ? '~' : cwd;
        term.write(`\x1b[32mguest@mohamed\x1b[0m:\x1b[34m${dir}\x1b[0m$ ${next}`);
        line = next;
      } else {
        histIdx = history.length;
        term.write('\r\x1b[K');
        const dir = cwd === '/' ? '~' : cwd;
        term.write(`\x1b[32mguest@mohamed\x1b[0m:\x1b[34m${dir}\x1b[0m$ `);
        line = '';
      }
    } else if (data >= ' ' && data !== '\x7f') {
      line += data;
      term.write(data);
    }
  });

  // Mobile slim key row
  drawer.querySelectorAll<HTMLButtonElement>('[data-term-key]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const k = btn.getAttribute('data-term-key');
      if (k === 'tab') {
        const comp = completeShellInput(line);
        if (comp && comp.length > line.length) {
          term.write(comp.slice(line.length));
          line = comp;
        }
      } else if (k === 'up' && histIdx > 0) {
        histIdx--;
        const next = history[histIdx] ?? '';
        term.write(`\r\x1b[K\x1b[32mguest@mohamed\x1b[0m:~$ ${next}`);
        line = next;
      } else if (k === 'down') {
        histIdx = Math.min(history.length, histIdx + 1);
        const next = history[histIdx] ?? '';
        term.write(`\r\x1b[K\x1b[32mguest@mohamed\x1b[0m:~$ ${next}`);
        line = next;
      } else if (k === 'ctrlc') {
        line = '';
        term.write('^C');
        writePrompt();
      }
      term.focus();
    });
  });

  window.addEventListener('resize', () => {
    if (!drawer.hidden) fitAddon.fit();
  });

  window.addEventListener('portfolio:terminal-open', () => {
    if (drawer.hidden) {
      drawer.hidden = false;
      document.getElementById('terminal-toggle')?.setAttribute('aria-expanded', 'true');
      fitAddon.fit();
      playSshIntro();
      term.focus();
    } else {
      ctx.close();
    }
  });
}
