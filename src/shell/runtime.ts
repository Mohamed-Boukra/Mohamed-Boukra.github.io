import '../styles/shell.css';
import type { Identity, Puzzle } from '../data/schema';
import type { HeroStats, Locale, ResolvedEntry, UiStrings } from '../lib/data';
import { buildVirtualFs } from './vfs';
import { mountShellDrawer, type ShellController } from './drawer';
import { mountCommandPalette, type PaletteController } from './palette';
import { mountTriangleSvg } from '../geometry/triangle';
import type { ShellContext } from './commands';

export interface ShellBootstrapPayload {
  lang: Locale;
  ui: UiStrings;
  identity: Identity;
  entries: ResolvedEntry[];
  puzzles: Puzzle[];
  stats: HeroStats;
  neofetchArt: string;
}

export interface RuntimeHooks {
  discoveries: Set<string>;
  recordDiscovery: (id: string) => void;
  setTheme: (theme: 'paper' | 'ink') => void;
  getTheme: () => 'paper' | 'ink';
  decodeBase64: (b64: string) => string;
}

export interface RuntimeInstance {
  shell: ShellController;
  palette: PaletteController;
  openGeoModal: () => void;
  closeGeoModal: () => void;
}

export function initShellRuntime(hooks: RuntimeHooks): RuntimeInstance {
  const dataEl = document.getElementById('shell-data');
  if (!dataEl || !dataEl.textContent) {
    throw new Error('Missing #shell-data payload');
  }
  const payload = JSON.parse(dataEl.textContent) as ShellBootstrapPayload;
  const phoneDecoded = hooks.decodeBase64(payload.identity.phoneB64);

  const vfsRoot = buildVirtualFs({
    lang: payload.lang,
    ui: payload.ui,
    identity: payload.identity,
    entries: payload.entries,
    puzzles: payload.puzzles,
    phoneDecoded,
  });

  // Fullscreen geometry modal
  const geoModal = document.createElement('div');
  geoModal.id = 'geo-modal';
  geoModal.className = 'geo-modal';
  geoModal.hidden = true;
  geoModal.setAttribute('role', 'dialog');
  geoModal.setAttribute('aria-modal', 'true');
  geoModal.setAttribute('aria-label', payload.ui.hero.geometry.title);

  const geoBar = document.createElement('div');
  geoBar.className = 'geo-modal-bar';
  const geoTitle = document.createElement('span');
  geoTitle.textContent = payload.ui.hero.geometry.title;
  const geoReadout = document.createElement('span');
  const geoBtns = document.createElement('div');
  geoBtns.style.display = 'flex';
  geoBtns.style.gap = '8px';

  const geoReset = document.createElement('button');
  geoReset.type = 'button';
  geoReset.className = 'chrome-btn';
  geoReset.textContent = payload.ui.hero.geometry.reset;

  const geoClose = document.createElement('button');
  geoClose.type = 'button';
  geoClose.className = 'chrome-btn';
  geoClose.textContent = `[ ${payload.ui.header.guiToggle} ]`;

  geoBtns.append(geoReset, geoClose);
  geoBar.append(geoTitle, geoReadout, geoBtns);

  const geoStage = document.createElement('div');
  geoStage.className = 'geo-modal-stage';
  const geoSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  geoSvg.setAttribute('viewBox', '0 0 360 270');
  geoSvg.setAttribute('role', 'group');
  geoSvg.setAttribute('aria-label', payload.ui.hero.geometry.ariaLabel);
  geoStage.appendChild(geoSvg);

  geoModal.append(geoBar, geoStage);
  document.body.appendChild(geoModal);

  let geoMounted = false;
  const openGeoModal = () => {
    geoModal.hidden = false;
    if (!geoMounted) {
      geoMounted = true;
      mountTriangleSvg({
        svg: geoSvg,
        readoutEl: geoReadout,
        resetBtn: geoReset,
        prefixR: payload.ui.hero.geometry.readoutPrefix,
        midLabel: payload.ui.hero.geometry.readoutMid,
        animate: false,
        onInteract: () => hooks.recordDiscovery('geo'),
      });
    }
    geoClose.focus();
  };

  const closeGeoModal = () => {
    geoModal.hidden = true;
  };

  geoClose.addEventListener('click', closeGeoModal);

  const ctx: ShellContext = {
    lang: payload.lang,
    ui: payload.ui,
    identity: payload.identity,
    entries: payload.entries,
    puzzles: payload.puzzles,
    stats: payload.stats,
    neofetchArt: payload.neofetchArt,
    phoneDecoded,
    vfsRoot,
    state: {
      cwd: '~',
      history: [],
      activePuzzleId: null,
      hintIndex: 0,
      discoveries: hooks.discoveries,
    },
    actions: {
      closeShell: () => {},
      clearOutput: () => {},
      setTheme: hooks.setTheme,
      getTheme: hooks.getTheme,
      switchLang: (targetLang) => {
        try {
          localStorage.setItem('lang', targetLang);
        } catch {
          // ignore
        }
        const hash = window.location.hash || '';
        window.location.href = `/${targetLang}/${hash}`;
      },
      jumpToSection: (id) => {
        window.location.hash = `#/${id}`;
        const el = document.getElementById(id);
        el?.scrollIntoView({ block: 'start' });
      },
      openUrl: (url) => {
        window.open(url, '_blank', 'noopener,noreferrer');
      },
      copyText: async (text) => {
        try {
          await navigator.clipboard.writeText(text);
          return true;
        } catch {
          return false;
        }
      },
      openGeo: openGeoModal,
      recordDiscovery: hooks.recordDiscovery,
    },
  };

  const shell = mountShellDrawer(ctx);
  const palette = mountCommandPalette(
    payload.ui,
    (secId) => {
      ctx.actions.jumpToSection(secId);
    },
    (cmd) => {
      shell.open();
      void shell.runCommand(cmd);
    }
  );

  return {
    shell,
    palette,
    openGeoModal,
    closeGeoModal,
  };
}
