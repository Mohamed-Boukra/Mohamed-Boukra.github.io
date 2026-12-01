import type { Locale } from '../lib/format';
import {
  decodeBase64Utf8,
  initThemeToggle,
  initCompetitionFilter,
  initAuthorActions,
  initScrollSpyAndHash,
  initLangToggleSync,
} from './gui';
import { mountTriangleSvg } from '../geometry/triangle';
import type { RuntimeInstance } from '../shell/runtime';

const DISCOVERIES_KEY = 'mohamed_discoveries_v1';
const TOTAL_DISCOVERIES = 8;

function loadDiscoveries(): Set<string> {
  try {
    const raw = localStorage.getItem(DISCOVERIES_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed.filter((x) => typeof x === 'string')) : new Set();
  } catch {
    return new Set();
  }
}

function saveDiscoveries(set: Set<string>): void {
  try {
    localStorage.setItem(DISCOVERIES_KEY, JSON.stringify(Array.from(set)));
  } catch {
    // ignore
  }
}

export function initApp(_lang: Locale): void {
  const discoveries = loadDiscoveries();
  const foundEl = document.getElementById('status-found');

  const updateFoundUi = () => {
    if (!foundEl) return;
    const tpl = foundEl.dataset.template ?? '{count}/{total} found';
    foundEl.textContent = tpl
      .replace('{count}', String(discoveries.size))
      .replace('{total}', String(TOTAL_DISCOVERIES));
  };

  const recordDiscovery = (id: string) => {
    if (!discoveries.has(id)) {
      discoveries.add(id);
      saveDiscoveries(discoveries);
      updateFoundUi();
    }
  };

  updateFoundUi();

  initThemeToggle(recordDiscovery);
  initCompetitionFilter();
  initAuthorActions();
  initScrollSpyAndHash();
  initLangToggleSync();

  // Mount hero geometry
  const heroSvg = document.getElementById('hero-geo-svg') as SVGSVGElement | null;
  if (heroSvg) {
    const readout = document.getElementById('hero-geo-readout');
    const resetBtn = document.getElementById('hero-geo-reset') as HTMLButtonElement | null;
    const text = readout?.textContent ?? '';
    const [prefixPart, midPart] = text.split('·');
    mountTriangleSvg({
      svg: heroSvg,
      readoutEl: readout,
      resetBtn,
      prefixR: prefixPart ? prefixPart.replace('—', '').trim() : 'R =',
      midLabel: midPart ? midPart.replace('—', '').trim() : 'nine-point radius = R/2 =',
      animate: true,
      onInteract: () => recordDiscovery('geo'),
    });
  }

  // Lazy-loaded shell & palette runtime
  let runtimePromise: Promise<RuntimeInstance> | null = null;
  const getRuntime = (): Promise<RuntimeInstance> => {
    if (!runtimePromise) {
      runtimePromise = import('../shell/runtime').then((m) =>
        m.initShellRuntime({
          discoveries,
          recordDiscovery,
          setTheme: (theme) => {
            document.documentElement.setAttribute('data-theme', theme);
            try {
              localStorage.setItem('theme', theme);
            } catch {
              // ignore
            }
            const btn = document.getElementById('theme-toggle') as HTMLButtonElement | null;
            if (btn) {
              btn.textContent = theme === 'ink' ? (btn.dataset.lightIcon ?? '☀') : (btn.dataset.darkIcon ?? '☾');
              btn.setAttribute('aria-pressed', theme === 'ink' ? 'true' : 'false');
            }
          },
          getTheme: () => (document.documentElement.getAttribute('data-theme') === 'ink' ? 'ink' : 'paper'),
          decodeBase64: decodeBase64Utf8,
        })
      );
    }
    return runtimePromise;
  };

  const withViewTransition = (fn: () => void) => {
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const doc = document as Document & { startViewTransition?: (cb: () => void) => void };
    if (!reduced && typeof doc.startViewTransition === 'function') {
      doc.startViewTransition(fn);
    } else {
      fn();
    }
  };

  const toggleShell = async () => {
    const rt = await getRuntime();
    withViewTransition(() => {
      rt.shell.toggle();
    });
  };

  const openPalette = async () => {
    const rt = await getRuntime();
    rt.palette.open();
  };

  document.getElementById('mode-toggle')?.addEventListener('click', () => {
    void toggleShell();
  });

  document.getElementById('palette-btn')?.addEventListener('click', () => {
    void openPalette();
  });

  // Restore open shell across EN/FR switch
  try {
    if (sessionStorage.getItem('shellOpen') === '1') {
      void getRuntime().then((rt) => rt.shell.open());
    }
  } catch {
    // ignore
  }

  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      void openPalette();
      return;
    }

    if (e.key === '~' || e.key === '`') {
      e.preventDefault();
      void toggleShell();
      return;
    }

    if (e.key === 'Escape') {
      if (runtimePromise) {
        void runtimePromise.then((rt) => {
          rt.palette.close();
          rt.closeGeoModal();
          if (rt.shell.isOpen()) {
            withViewTransition(() => rt.shell.close());
          }
        });
      }
    }
  });
}
