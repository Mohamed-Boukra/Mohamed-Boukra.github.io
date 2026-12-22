import { getTheme, setTheme, type Locale } from '../scripts/app';
import { mountTerminalDrawer } from './drawer';
import { buildVirtualFs, type TerminalPayload } from './vfs';

export function initShellRuntime(_lang: Locale): void {
  const el = document.getElementById('portfolio-data');
  if (!el?.textContent) return;

  const payload = JSON.parse(el.textContent) as TerminalPayload;
  const vfs = buildVirtualFs(payload);
  let cwd = '/';

  const log = document.getElementById('terminal-log');

  let drawerHandle: { open: () => void; close: () => void } = {
    open: () => {},
    close: () => {},
  };

  drawerHandle = mountTerminalDrawer({
    payload,
    vfs,
    get cwd() {
      return cwd;
    },
    setCwd(next) {
      cwd = next;
    },
    setTheme,
    getTheme,
    switchLang(nextLang) {
      try {
        localStorage.setItem('lang', nextLang);
      } catch {
        // ignore
      }
      window.location.href = `/${nextLang}/${window.location.hash}`;
    },
    clear() {
      if (log) log.innerHTML = '';
    },
    close() {
      drawerHandle.close();
    },
    async copyText(text) {
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        // ignore
      }
    },
    openUrl(url) {
      window.open(url, '_blank', 'noopener');
    },
  });

  window.addEventListener('portfolio:terminal-open', () => {
    const drawer = document.getElementById('terminal-drawer');
    if (drawer?.hidden) drawerHandle.open();
    else drawerHandle.close();
  });
}
