export type Locale = 'en' | 'fr';

const REDUCED_MOTION = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function setTheme(theme: 'light' | 'dark'): void {
  document.documentElement.setAttribute('data-theme', theme);
  try {
    localStorage.setItem('theme', theme);
  } catch {
    // ignore storage errors
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', theme === 'dark' ? '#0E1030' : '#EEF1F7');
  }
  window.dispatchEvent(new CustomEvent('portfolio:theme-change', { detail: { theme } }));
}

export function getTheme(): 'light' | 'dark' {
  return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
}

function initLogoIntro(): void {
  const logo = document.getElementById('brand-logo');
  if (!logo || REDUCED_MOTION()) return;
  try {
    if (sessionStorage.getItem('logoIntroPlayed') === '1') return;
    sessionStorage.setItem('logoIntroPlayed', '1');
  } catch {
    // ignore
  }
  logo.classList.add('is-intro');
  window.setTimeout(() => {
    logo.classList.remove('is-intro');
  }, 800);
}

function initThemeToggle(): void {
  setTheme(getTheme());
  const btn = document.getElementById('theme-toggle');
  btn?.addEventListener('click', () => {
    const next = getTheme() === 'dark' ? 'light' : 'dark';
    const docAny = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> };
    };
    if (!docAny.startViewTransition || REDUCED_MOTION()) {
      setTheme(next);
      return;
    }

    const r = btn.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const maxR = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = docAny.startViewTransition(() => setTheme(next));
    void transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${maxR}px at ${x}px ${y}px)`],
        },
        {
          duration: 420,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          pseudoElement: '::view-transition-new(root)',
        }
      );
    });
  });
}

function initLangSwitch(): void {
  document.querySelectorAll<HTMLAnchorElement>('[data-lang-switch]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = link.getAttribute('href') ?? '/en/';
      const targetLang = target.includes('/fr/') ? 'fr' : 'en';
      try {
        localStorage.setItem('lang', targetLang);
      } catch {
        // ignore
      }
      window.location.href = `${target}${window.location.hash}`;
    });
  });
}

let scrollLockCount = 0;
let lockedScrollY = 0;

export function setBodyScrollLock(locked: boolean): void {
  if (locked) {
    if (scrollLockCount === 0) {
      lockedScrollY = window.scrollY;
      document.documentElement.style.overflow = 'hidden';
    }
    scrollLockCount++;
  } else {
    scrollLockCount = Math.max(0, scrollLockCount - 1);
    if (scrollLockCount === 0) {
      document.documentElement.style.overflow = '';
      if (Math.abs(window.scrollY - lockedScrollY) > 2) {
        window.scrollTo({ top: lockedScrollY, behavior: 'instant' as ScrollBehavior });
      }
    }
  }
}

function resetBodyScrollLock(): void {
  scrollLockCount = 0;
  document.documentElement.style.overflow = '';
}

function initMobileNav(): void {
  const toggle = document.getElementById('nav-toggle');
  const drawer = document.getElementById('mobile-nav');
  if (!toggle || !drawer) return;

  // Portal to document.body so .site-header's backdrop-filter never breaks position:fixed
  if (drawer.parentElement !== document.body) {
    document.body.appendChild(drawer);
  }

  let isOpen = false;
  const setOpen = (open: boolean) => {
    if (isOpen === open) return;
    isOpen = open;
    drawer.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', toggle.getAttribute(open ? 'data-label-close' : 'data-label-open') ?? '');
    setBodyScrollLock(open);
    if (open) drawer.querySelector<HTMLElement>('a')?.focus({ preventScroll: true });
  };

  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    setOpen(Boolean(drawer.hidden));
  });

  drawer.querySelectorAll('a, button').forEach((el) => {
    el.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('click', (e) => {
    if (isOpen && !drawer.contains(e.target as Node) && !toggle.contains(e.target as Node)) {
      setOpen(false);
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen) {
      setOpen(false);
      toggle.focus({ preventScroll: true });
    }
  });

  const resetDrawer = () => setOpen(false);
  window.addEventListener('pagehide', resetDrawer);
  window.addEventListener('pageshow', resetDrawer);
}

function initScore(): void {
  const items = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-score]'));
  const panels = Array.from(document.querySelectorAll<HTMLElement>('[data-score-panel]'));
  const select = (btn: HTMLButtonElement) => {
    items.forEach((i) => i.setAttribute('aria-pressed', String(i === btn)));
    panels.forEach((p) => {
      p.hidden = p.dataset.scorePanel !== btn.dataset.score;
    });
  };
  items.forEach((btn) => {
    btn.addEventListener('click', () => select(btn));
  });
  // Moving across the chart reads one month at a time: what was running then stays lit
  const chart = document.getElementById('score');
  const grid = chart?.querySelector<HTMLElement>('.score-grid');
  const cursor = document.getElementById('score-cursor');
  if (chart && grid && cursor) {
    const months = Number(cursor.dataset.months);
    const format = new Intl.DateTimeFormat(document.documentElement.lang, { month: 'long', year: 'numeric' });
    const lanes = grid.parentElement!;
    const nowAt = Math.max(...items.map((i) => Number(i.dataset.to)));
    const stop = () => {
      cursor.hidden = true;
      chart.classList.remove('is-reading');
    };
    lanes.addEventListener('pointermove', (e) => {
      const r = grid.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      if (e.pointerType !== 'mouse' || x < 0 || x > nowAt) return stop();
      const month = Math.min(months - 1, Math.floor(x * months));
      cursor.hidden = false;
      cursor.style.left = `${x * 100}%`;
      cursor.classList.toggle('is-late', x > 0.8);
      cursor.firstElementChild!.textContent = format.format(new Date(Number(cursor.dataset.firstYear), month, 15));
      chart.classList.add('is-reading');
      items.forEach((i) => {
        const during = Number(i.dataset.from) < (month + 1) / months - 1e-4 && Number(i.dataset.to) > month / months + 1e-4;
        i.classList.toggle('is-during', during);
      });
    });
    lanes.addEventListener('pointerleave', stop);
  }

  // Small screens get the list instead of the chart, already open
  const list = document.getElementById('score-list') as HTMLDetailsElement | null;
  if (list && window.matchMedia('(max-width: 1000px)').matches) list.open = true;
}

function initCompetitionFilter(): void {
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-role-filter]');
  const items = document.querySelectorAll<HTMLElement>('[data-comp-roles]');
  const groups = document.querySelectorAll<HTMLElement>('[data-comp-year-group]');
  if (buttons.length === 0) return;

  const applyFilter = (role: string) => {
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.getAttribute('data-role-filter') === role)));
    items.forEach((item) => {
      const roles = (item.getAttribute('data-comp-roles') ?? '').split(/\s+/).filter(Boolean);
      item.hidden = role !== 'all' && !roles.includes(role);
    });
    groups.forEach((group) => {
      const visible = group.querySelectorAll('[data-comp-roles]:not([hidden])').length;
      group.hidden = visible === 0;
    });
    try {
      sessionStorage.setItem('selectedCompFilter', role);
    } catch {
      // ignore
    }
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const role = btn.getAttribute('data-role-filter') ?? 'all';
      applyFilter(role);
    });
  });

  try {
    const savedFilter = sessionStorage.getItem('selectedCompFilter');
    if (savedFilter && savedFilter !== 'all') {
      applyFilter(savedFilter);
    }
  } catch {
    // ignore
  }
}

function initCertLightbox(): void {
  const dialog = document.getElementById('cert-lightbox') as HTMLDialogElement | null;
  const titleEl = document.getElementById('cert-lightbox-title');
  const bodyEl = document.getElementById('cert-lightbox-body');
  const openLink = document.getElementById('cert-lightbox-open') as HTMLAnchorElement | null;
  const closeBtn = document.getElementById('cert-lightbox-close');
  if (!dialog || !titleEl || !bodyEl || !openLink || !closeBtn) return;

  const close = () => {
    if (dialog.open) dialog.close();
    bodyEl.innerHTML = '';
  };

  closeBtn.addEventListener('click', close);
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) close();
  });

  document.querySelectorAll<HTMLAnchorElement>('[data-cert-src]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const src = link.getAttribute('data-cert-src');
      const title = link.getAttribute('data-cert-title') ?? 'Certificate';
      if (!src) return;

      titleEl.textContent = title;
      openLink.href = src;
      bodyEl.innerHTML = '';

      // Always the image: many browsers cannot show a PDF inside a page. The original is one click away.
      const img = document.createElement('img');
      img.className = 'cert-dialog-media';
      img.src = src.replace(/^\/certs\//, '/certs-webp/').replace(/\.(pdf|png|jpe?g)$/i, '.webp');
      img.alt = title;
      bodyEl.appendChild(img);

      dialog.showModal();
    });
  });
}

/** Highlights the link of the section under the header. Sections without a link highlight nothing. */
function initActiveNavHighlight(): void {
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.site-nav a[href^="#"], .mobile-nav a[href^="#"]'));
  const sections = Array.from(document.querySelectorAll<HTMLElement>('main > section[id]'));
  if (!links.length || !sections.length) return;

  let current: string | null = null;
  let queued = false;
  const update = () => {
    queued = false;
    const line = window.innerHeight * 0.35;
    const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    const active = atEnd ? sections.at(-1) : sections.filter((s) => s.getBoundingClientRect().top <= line).at(-1);
    const id = active?.id ?? '';
    if (id === current) return;
    current = id;
    links.forEach((l) => {
      if (l.hash === `#${id}`) l.setAttribute('aria-current', 'true');
      else l.removeAttribute('aria-current');
    });
  };
  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  };
  update();
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue, { passive: true });
}

function initCopyEmail(): void {
  const btn = document.getElementById('copy-email');
  if (!btn) return;
  const label = btn.textContent;
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.email ?? '');
      btn.textContent = btn.dataset.done ?? label;
      window.setTimeout(() => (btn.textContent = label), 1800);
    } catch {
      // clipboard refused: the address is still visible and selectable
    }
  });
}

function initExploreScrollMemory(): void {
  const isMainPage = Boolean(document.getElementById('projects'));

  const saveScrollState = () => {
    if (!isMainPage) return;
    try {
      sessionStorage.setItem('exploreScrollY', String(window.scrollY));
    } catch {
      // ignore
    }
  };

  // Save scrollY when entering an explore page or leaving the main page (for browser Back / Alt+Left)
  document.querySelectorAll<HTMLAnchorElement>('[data-explore-entrance]').forEach((link) => {
    link.addEventListener('click', saveScrollState);
  });
  window.addEventListener('pagehide', () => {
    saveScrollState();
    resetBodyScrollLock();
  });

  let restoredTargetY: number | null = null;
  const applyRestoredScroll = () => {
    if (restoredTargetY === null) return;
    window.scrollTo({ top: restoredTargetY, behavior: 'instant' as ScrollBehavior });
  };

  const tryRestore = () => {
    if (!isMainPage) return;
    try {
      const saved = sessionStorage.getItem('exploreScrollY');
      if (saved && sessionStorage.getItem('returningFromExplore') === '1') {
        sessionStorage.removeItem('returningFromExplore');
        sessionStorage.removeItem('exploreScrollY');
        sessionStorage.removeItem('skipHeroIntro');
        if ('scrollRestoration' in history) {
          history.scrollRestoration = 'manual';
        }
        if (window.location.hash) {
          history.replaceState(null, '', window.location.pathname + window.location.search);
        }
        const y = Number(saved);
        if (Number.isFinite(y)) {
          restoredTargetY = y;
          applyRestoredScroll();
          window.requestAnimationFrame(applyRestoredScroll);
          window.addEventListener('load', applyRestoredScroll, { once: true });
          void document.fonts?.ready.then(applyRestoredScroll);
          window.setTimeout(applyRestoredScroll, 160);
        }
      } else if (restoredTargetY !== null) {
        applyRestoredScroll();
      }
    } catch {
      // ignore
    }
  };

  tryRestore();
  window.addEventListener('pageshow', tryRestore);
}

function initSoundToggle(): void {
  const btn = document.getElementById('sound-toggle');
  if (!btn) return;
  const sync = (on: boolean) => {
    btn.setAttribute('aria-pressed', String(on));
    btn.textContent = (on ? btn.dataset.labelOn : btn.dataset.labelOff) ?? '';
  };
  void import('./sound').then((mod) => {
    sync(mod.isSoundEnabled());
    btn.addEventListener('click', () => {
      const next = !mod.isSoundEnabled();
      mod.setSoundEnabled(next);
      if (next) mod.playUiClick(540, 0.03);
      sync(next);
    });
  });
}

function initCvSheets(): void {
  const wraps = Array.from(document.querySelectorAll<HTMLElement>('[data-cv-sheet-wrap]'));
  if (!wraps.length) return;

  const entries = wraps
    .map((wrap) => ({
      wrap,
      trigger: wrap.querySelector<HTMLButtonElement>('[data-cv-trigger]'),
      panel: wrap.querySelector<HTMLElement>('[data-cv-panel]'),
      backdrop: wrap.querySelector<HTMLElement>('[data-cv-backdrop]'),
      closeBtn: wrap.querySelector<HTMLButtonElement>('[data-cv-close]'),
      links: Array.from(wrap.querySelectorAll<HTMLAnchorElement>('[data-cv-download]')),
      portaled: false,
    }))
    .filter((e): e is typeof e & { trigger: HTMLButtonElement; panel: HTMLElement } =>
      Boolean(e.trigger && e.panel)
    );

  let anyPortaledOpen = false;

  const closeAll = () => {
    entries.forEach((e) => {
      e.wrap.classList.remove('is-open');
      e.trigger.setAttribute('aria-expanded', 'false');
      e.panel.hidden = true;
      if (e.backdrop) e.backdrop.hidden = true;
      if (e.portaled) {
        if (e.backdrop) e.wrap.appendChild(e.backdrop);
        e.wrap.appendChild(e.panel);
        e.portaled = false;
      }
    });
    if (anyPortaledOpen) {
      anyPortaledOpen = false;
      setBodyScrollLock(false);
    }
  };

  entries.forEach((entry) => {
    entry.trigger.addEventListener('click', (ev) => {
      ev.stopPropagation();
      const willOpen = entry.panel.hidden;
      closeAll();
      if (willOpen) {
        const isPhone = window.innerWidth <= 768;
        if (isPhone) {
          // Portal directly to document.body so header backdrop-filter/transform never breaks fixed bottom-sheet
          if (entry.backdrop) document.body.appendChild(entry.backdrop);
          document.body.appendChild(entry.panel);
          entry.portaled = true;
          anyPortaledOpen = true;
          setBodyScrollLock(true);
        }
        entry.wrap.classList.add('is-open');
        entry.trigger.setAttribute('aria-expanded', 'true');
        entry.panel.hidden = false;
        // Open upwards when the panel would run off the bottom of the screen
        entry.wrap.classList.remove('opens-up');
        const below = window.innerHeight - entry.trigger.getBoundingClientRect().bottom;
        entry.wrap.classList.toggle('opens-up', !isPhone && below < entry.panel.offsetHeight + 16);
        if (entry.backdrop) entry.backdrop.hidden = false;
      }
    });

    entry.closeBtn?.addEventListener('click', closeAll);
    entry.backdrop?.addEventListener('click', closeAll);

    entry.links.forEach((a) => {
      a.addEventListener('click', () => {
        const status = a.querySelector<HTMLElement>('[data-cv-status]');
        a.classList.add('is-downloading');
        if (status) status.textContent = '✓';
        window.setTimeout(() => {
          a.classList.remove('is-downloading');
          if (status) status.textContent = '↓';
          closeAll();
        }, 450);
      });
    });
  });

  document.addEventListener('click', (e) => {
    const t = e.target as HTMLElement | null;
    if (t && !t.closest('[data-cv-sheet-wrap]') && !t.closest('[data-cv-panel]')) {
      closeAll();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const open = entries.find((x) => !x.panel.hidden);
    closeAll();
    open?.trigger.focus({ preventScroll: true });
  });

  window.addEventListener('pagehide', closeAll);
  window.addEventListener('pageshow', closeAll);
}

export function initApp(lang: Locale): void {
  document.documentElement.classList.add('js-ready');
  initLogoIntro();
  initThemeToggle();
  initSoundToggle();
  initCvSheets();
  initLangSwitch();
  initMobileNav();
  initScore();
  initCompetitionFilter();
  initActiveNavHighlight();
  initCertLightbox();
  initCopyEmail();
  document.querySelectorAll('[data-flashcard]').forEach((card) => {
    card.addEventListener('click', () => card.setAttribute('aria-pressed', String(card.getAttribute('aria-pressed') !== 'true')));
  });
  initExploreScrollMemory();

  // Background canvas + hero 2D portrait + lazy 3D Head Guide + Contact hanging badges + smart cursor/previews
  void import('./background').then((m) => m.initBackgroundCanvas()).catch(() => {});
  void import('./portrait').then((m) => m.initPortraitStage()).catch(() => {});
  if (document.getElementById('head-guide')) {
    void import('./headGuide').then((m) => m.initHeadGuide()).catch(() => {});
  }
  if (document.getElementById('skill-sky')) {
    void import('./skillSky').then((m) => m.initSkillSky()).catch(() => {});
  }
  void import('./badges').then((m) => m.initBadges(lang)).catch(() => {});
  void import('./smartCursor').then((m) => m.initSmartCursorAndPreviews(lang)).catch(() => {});

  // Scroll animations & Journey path
  void import('./motion').then((m) => m.initScrollMotion()).catch(() => {});

  // The terminal is loaded on first use, and only on pages that contain it
  if (!document.getElementById('terminal-drawer')) return;
  let runtime: Promise<void> | null = null;
  const openTerminal = async (command?: string) => {
    runtime ??= import('../shell/runtime').then((m) => m.initShellRuntime(lang));
    await runtime;
    window.dispatchEvent(command ? new CustomEvent('portfolio:terminal-run', { detail: command }) : new CustomEvent('portfolio:terminal-toggle'));
  };

  document.querySelectorAll('#terminal-toggle, [data-terminal-run]').forEach((btn) => {
    btn.addEventListener('click', () => void openTerminal((btn as HTMLElement).dataset.terminalRun));
  });

  window.addEventListener('keydown', (e) => {
    const target = e.target as HTMLElement | null;
    const isInput =
      target &&
      (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);

    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      void openTerminal();
      return;
    }

    if (!isInput && (e.key === '~' || e.key === '`')) {
      e.preventDefault();
      void openTerminal();
    }
  });
}
