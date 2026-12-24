import '@xterm/xterm/css/xterm.css';
import '@fontsource/ubuntu-mono';
import { Terminal } from '@xterm/xterm';
import { FitAddon } from '@xterm/addon-fit';
import { getTheme, setTheme, type Locale } from '../scripts/app';
import { playUiClick } from '../scripts/sound';
import { completeShellInput, executeCommand, type TerminalContext } from './commands';
import { buildVirtualFs, HOME_DIR, type TerminalPayload } from './vfs';

const ASCII_RAMP = ' .:-=+*#%@';

export function initShellRuntime(_lang: Locale): void {
  const el = document.getElementById('portfolio-data');
  const drawer = document.getElementById('terminal-drawer');
  const mount = document.getElementById('xterm-mount');
  if (!el?.textContent || !drawer || !mount) return;

  const payload = JSON.parse(el.textContent) as TerminalPayload;
  const vfs = buildVirtualFs(payload);
  let cwd = HOME_DIR;
  const history: string[] = [];
  const aliases = new Map<string, string>([
    ['ll', 'ls -lah'],
    ['la', 'ls -a'],
  ]);
  let histIdx = 0;
  let line = '';
  let sshPlayed = false;
  let headAnimStop: (() => void) | null = null;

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

  const displayCwd = () => (cwd === HOME_DIR ? '~' : cwd.startsWith(`${HOME_DIR}/`) ? `~${cwd.slice(HOME_DIR.length)}` : cwd);

  const writePrompt = () => {
    term.write(`\r\n\x1b[32mguest@mohamed\x1b[0m:\x1b[34m${displayCwd()}\x1b[0m$ `);
  };

  const startHeadAscii = async () => {
    term.writeln('Loading 3D head... (press q or Ctrl+C to stop)');
    try {
      const [THREE, { GLTFLoader }, { MeshoptDecoder }] = await Promise.all([
        import('three'),
        import('three/examples/jsm/loaders/GLTFLoader.js'),
        import('three/examples/jsm/libs/meshopt_decoder.module.js'),
      ]);
      const loader = new GLTFLoader();
      loader.setMeshoptDecoder(MeshoptDecoder);
      const gltf = await loader.loadAsync('/models/avatar-mobile.glb');

      const pts: Array<{ x: number; y: number; z: number; nx: number; ny: number; nz: number }> = [];
      const box = new THREE.Box3().setFromObject(gltf.scene);
      const center = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());
      const scale = 1.6 / (Math.max(size.x, size.y, size.z) || 1);

      gltf.scene.traverse((obj) => {
        if (!(obj instanceof THREE.Mesh)) return;
        const pos = obj.geometry.attributes.position;
        const norm = obj.geometry.attributes.normal;
        if (!pos) return;
        const stride = Math.max(1, Math.floor(pos.count / 2400));
        const v = new THREE.Vector3();
        const n = new THREE.Vector3();
        for (let i = 0; i < pos.count; i += stride) {
          v.fromBufferAttribute(pos, i).sub(center).multiplyScalar(scale);
          if (norm) n.fromBufferAttribute(norm, i).normalize();
          else n.set(0, 0, 1);
          pts.push({ x: v.x, y: v.y, z: v.z, nx: n.x, ny: n.y, nz: n.z });
        }
      });

      const cols = Math.min(72, Math.max(40, term.cols - 4));
      const rows = Math.min(26, Math.max(16, term.rows - 4));
      let angle = 0;
      let timer = 0;

      const stop = () => {
        window.clearInterval(timer);
        headAnimStop = null;
        term.write('\x1b[?25h\r\n');
        writePrompt();
      };
      headAnimStop = stop;

      term.write('\x1b[2J\x1b[?25l');
      timer = window.setInterval(() => {
        const zBuf = new Float32Array(cols * rows).fill(-999);
        const charBuf = new Array<string>(cols * rows).fill(' ');
        const ca = Math.cos(angle);
        const sa = Math.sin(angle);

        for (const p of pts) {
          const rx = p.x * ca - p.z * sa;
          const rz = p.x * sa + p.z * ca;
          const rnx = p.nx * ca - p.nz * sa;
          const rnz = p.nx * sa + p.nz * ca;

          const sx = Math.floor(cols / 2 + rx * cols * 0.42);
          const sy = Math.floor(rows / 2 - p.y * rows * 0.52);
          if (sx >= 0 && sx < cols && sy >= 0 && sy < rows) {
            const idx = sy * cols + sx;
            if (rz > zBuf[idx]!) {
              zBuf[idx] = rz;
              const lum = Math.max(0.1, Math.min(1, rnx * 0.35 + p.ny * 0.35 + rnz * 0.65));
              charBuf[idx] = ASCII_RAMP[Math.floor(lum * (ASCII_RAMP.length - 1))] ?? '.';
            }
          }
        }

        let frame = '\x1b[H';
        for (let r = 0; r < rows; r++) {
          frame += charBuf.slice(r * cols, (r + 1) * cols).join('') + '\r\n';
        }
        term.write(frame);
        angle += 0.09;
      }, 65);
    } catch {
      term.writeln('Unable to load /models/avatar-mobile.glb');
      writePrompt();
    }
  };

  const ctx: TerminalContext = {
    payload,
    vfs,
    get cwd() {
      return cwd;
    },
    history,
    aliases,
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
      if (headAnimStop) headAnimStop();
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
    startHeadAscii: () => {
      void startHeadAscii();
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
    if (!drawer.hidden && !headAnimStop) {
      writePrompt();
    }
  };

  const playSshIntro = () => {
    if (sshPlayed) {
      line = '';
      writePrompt();
      return;
    }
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
    }, 90);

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
    playUiClick(560, 0.018);
    if (headAnimStop) {
      if (data === 'q' || data === 'Q' || data === '\u0003') {
        headAnimStop();
      }
      return;
    }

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
      line = '';
      term.write('^C');
      writePrompt();
    } else if (data === '\u000c') {
      term.clear();
      writePrompt();
      term.write(line);
    } else if (data === '\u0012') {
      const match = [...history].reverse().find((h) => !line || h.includes(line));
      if (match) {
        term.write('\r\x1b[K');
        term.write(`\x1b[32mguest@mohamed\x1b[0m:\x1b[34m${displayCwd()}\x1b[0m$ ${match}`);
        line = match;
      }
    } else if (data === '\x1b[A') {
      if (histIdx > 0) {
        histIdx--;
        const next = history[histIdx] ?? '';
        term.write('\r\x1b[K');
        term.write(`\x1b[32mguest@mohamed\x1b[0m:\x1b[34m${displayCwd()}\x1b[0m$ ${next}`);
        line = next;
      }
    } else if (data === '\x1b[B') {
      if (histIdx < history.length - 1) {
        histIdx++;
        const next = history[histIdx] ?? '';
        term.write('\r\x1b[K');
        term.write(`\x1b[32mguest@mohamed\x1b[0m:\x1b[34m${displayCwd()}\x1b[0m$ ${next}`);
        line = next;
      } else {
        histIdx = history.length;
        term.write('\r\x1b[K');
        term.write(`\x1b[32mguest@mohamed\x1b[0m:\x1b[34m${displayCwd()}\x1b[0m$ `);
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
      if (headAnimStop && k === 'ctrlc') {
        headAnimStop();
        return;
      }
      if (k === 'tab') {
        const comp = completeShellInput(line);
        if (comp && comp.length > line.length) {
          term.write(comp.slice(line.length));
          line = comp;
        }
      } else if (k === 'up' && histIdx > 0) {
        histIdx--;
        const next = history[histIdx] ?? '';
        term.write(`\r\x1b[K\x1b[32mguest@mohamed\x1b[0m:\x1b[34m${displayCwd()}\x1b[0m$ ${next}`);
        line = next;
      } else if (k === 'down') {
        histIdx = Math.min(history.length, histIdx + 1);
        const next = history[histIdx] ?? '';
        term.write(`\r\x1b[K\x1b[32mguest@mohamed\x1b[0m:\x1b[34m${displayCwd()}\x1b[0m$ ${next}`);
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
