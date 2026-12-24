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
  const btn = document.getElementById('theme-toggle');
  const labelSpan = btn?.querySelector('[data-theme-text]');
  if (btn && labelSpan) {
    const nextLabel =
      theme === 'dark'
        ? btn.getAttribute('data-label-light') ?? 'Light'
        : btn.getAttribute('data-label-dark') ?? 'Dark';
    labelSpan.textContent = nextLabel;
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

function initMobileNav(): void {
  const toggle = document.getElementById('nav-toggle');
  const drawer = document.getElementById('mobile-nav');
  if (!toggle || !drawer) return;

  const setOpen = (open: boolean) => {
    drawer.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    if (window.innerWidth <= 768) {
      document.body.style.overflow = open ? 'hidden' : '';
    }
  };

  toggle.addEventListener('click', () => {
    setOpen(Boolean(drawer.hidden));
  });

  drawer.querySelectorAll('a, button').forEach((el) => {
    el.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('click', (e) => {
    if (!drawer.hidden && !drawer.contains(e.target as Node) && !toggle.contains(e.target as Node)) {
      setOpen(false);
    }
  });
}

function initJourneyToggles(): void {
  const triggers = document.querySelectorAll<HTMLButtonElement>('[data-journey-toggle]');
  triggers.forEach((btn, idx) => {
    const panelId = btn.getAttribute('aria-controls');
    const panel = panelId ? document.getElementById(panelId) : null;
    if (!panel) return;
    if (idx > 0) {
      btn.setAttribute('aria-expanded', 'false');
      panel.hidden = true;
    }
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      panel.hidden = expanded;
    });
  });

  // Light each Journey node as it enters view
  const nodes = document.querySelectorAll<HTMLElement>('[data-journey-node]');
  if (nodes.length > 0 && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.classList.toggle('is-active-node', entry.isIntersecting);
        }
      },
      { threshold: 0.35 }
    );
    nodes.forEach((n) => io.observe(n));
  }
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

  // Olympiad timeline strip: click scrolls to entry
  document.querySelectorAll<HTMLButtonElement>('[data-timeline-target]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-timeline-target');
      const target = id ? document.getElementById(id) : null;
      target?.scrollIntoView({ behavior: REDUCED_MOTION() ? 'auto' : 'smooth', block: 'center' });
    });
  });
}

function initProjectReadMore(): void {
  document.querySelectorAll<HTMLButtonElement>('[data-read-more]').forEach((btn) => {
    const id = btn.getAttribute('data-read-more');
    const extra = id ? document.getElementById(id) : null;
    if (!extra) return;
    btn.addEventListener('click', () => {
      const isHidden = extra.hidden;
      extra.hidden = !isHidden;
      btn.setAttribute('aria-expanded', String(isHidden));
      btn.textContent = isHidden
        ? btn.getAttribute('data-label-less') ?? 'Show less'
        : btn.getAttribute('data-label-more') ?? 'Read more';
    });
  });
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

      if (src.toLowerCase().endsWith('.pdf')) {
        const frame = document.createElement('iframe');
        frame.className = 'cert-dialog-media';
        frame.src = src;
        frame.title = title;
        bodyEl.appendChild(frame);
      } else {
        const img = document.createElement('img');
        img.className = 'cert-dialog-media';
        img.src = src;
        img.alt = title;
        bodyEl.appendChild(img);
      }

      dialog.showModal();
    });
  });
}

function initProjectScrollHighlight(): void {
  const rows = Array.from(document.querySelectorAll<HTMLElement>('[data-proj-row]'));
  if (!rows.length || !('IntersectionObserver' in window)) return;

  const io = new IntersectionObserver(
    (entries) => {
      const vis = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      const top = vis[0]?.target;
      if (!top) return;
      rows.forEach((r) => r.classList.toggle('is-current', r === top));
    },
    { rootMargin: '-22% 0px -45% 0px', threshold: [0.1, 0.35] }
  );
  rows.forEach((r) => io.observe(r));
}

function initActiveNavHighlight(): void {
  const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.site-nav a[href*="#"]'));
  if (!navLinks.length || !('IntersectionObserver' in window)) return;

  const sectionMap = new Map<string, HTMLAnchorElement>();
  for (const link of navLinks) {
    const hashIdx = link.href.indexOf('#');
    if (hashIdx !== -1) {
      const id = link.href.slice(hashIdx + 1);
      if (id) sectionMap.set(id, link);
    }
  }

  const sections = Array.from(sectionMap.keys())
    .map((id) => document.getElementById(id))
    .filter((el): el is HTMLElement => Boolean(el));

  if (!sections.length) return;

  const io = new IntersectionObserver(
    (entries) => {
      const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      const top = visible[0];
      if (!top) return;
      navLinks.forEach((l) => l.classList.remove('is-active'));
      sectionMap.get(top.target.id)?.classList.add('is-active');
    },
    { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.4] }
  );

  sections.forEach((s) => io.observe(s));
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

  // Save scrollY when entering an explore page or leaving the main page (for browser Back)
  document.querySelectorAll<HTMLAnchorElement>('[data-explore-entrance]').forEach((link) => {
    link.addEventListener('click', (e) => {
      saveScrollState();
      if (REDUCED_MOTION() || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const href = link.getAttribute('href');
      if (!href) return;
      e.preventDefault();
      const wipe = document.createElement('div');
      wipe.className = 'mb-page-wipe';
      wipe.innerHTML = '<div class="mb-wipe-dark"></div><div class="mb-wipe-blue"></div>';
      document.body.appendChild(wipe);
      requestAnimationFrame(() => wipe.classList.add('is-covering'));
      window.setTimeout(() => {
        window.location.href = href;
      }, 360);
    });
  });
  window.addEventListener('pagehide', saveScrollState);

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

function initSoundToggle(lang: Locale): void {
  const btns = [
    document.getElementById('sound-toggle'),
    document.getElementById('mobile-sound-btn'),
  ].filter((b): b is HTMLElement => Boolean(b));
  if (!btns.length) return;
  const sync = async () => {
    const mod = await import('./sound');
    const on = mod.isSoundEnabled();
    const label = on
      ? lang === 'fr'
        ? 'Son : On'
        : 'Sound: On'
      : lang === 'fr'
        ? 'Son : Off'
        : 'Sound: Off';
    btns.forEach((b) => {
      b.setAttribute('aria-pressed', String(on));
      b.textContent = label;
    });
  };
  void sync();
  btns.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const mod = await import('./sound');
      const next = !mod.isSoundEnabled();
      mod.setSoundEnabled(next);
      if (next) mod.playUiClick(540, 0.03);
      void sync();
    });
  });
}

function initCvSheets(): void {
  const wraps = Array.from(document.querySelectorAll<HTMLElement>('[data-cv-sheet-wrap]'));
  if (!wraps.length) return;

  const closeAll = () => {
    wraps.forEach((w) => {
      const btn = w.querySelector<HTMLButtonElement>('[data-cv-trigger]');
      const panel = w.querySelector<HTMLElement>('[data-cv-panel]');
      const backdrop = w.querySelector<HTMLElement>('[data-cv-backdrop]');
      w.classList.remove('is-open');
      btn?.setAttribute('aria-expanded', 'false');
      if (panel) panel.hidden = true;
      if (backdrop) backdrop.hidden = true;
    });
  };

  wraps.forEach((wrap) => {
    const trigger = wrap.querySelector<HTMLButtonElement>('[data-cv-trigger]');
    const panel = wrap.querySelector<HTMLElement>('[data-cv-panel]');
    const backdrop = wrap.querySelector<HTMLElement>('[data-cv-backdrop]');
    const closeBtn = wrap.querySelector<HTMLButtonElement>('[data-cv-close]');
    const links = Array.from(wrap.querySelectorAll<HTMLAnchorElement>('[data-cv-download]'));

    if (!trigger || !panel) return;

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = panel.hidden;
      closeAll();
      if (willOpen) {
        wrap.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
        panel.hidden = false;
        if (backdrop) backdrop.hidden = false;
      }
    });

    closeBtn?.addEventListener('click', closeAll);
    backdrop?.addEventListener('click', closeAll);

    links.forEach((a) => {
      a.addEventListener('click', () => {
        const status = a.querySelector<HTMLElement>('[data-cv-status]');
        a.classList.add('is-downloading');
        if (status) status.textContent = '✓';
        window.setTimeout(() => {
          a.classList.remove('is-downloading');
          if (status) status.textContent = '↓';
        }, 1400);
      });
    });
  });

  document.addEventListener('click', (e) => {
    const t = e.target as HTMLElement | null;
    if (t && !t.closest('[data-cv-sheet-wrap]')) closeAll();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAll();
  });
}

export function initApp(lang: Locale): void {
  document.documentElement.classList.add('js-ready');
  initLogoIntro();
  initThemeToggle();
  initSoundToggle(lang);
  initCvSheets();
  initLangSwitch();
  initMobileNav();
  initJourneyToggles();
  initCompetitionFilter();
  initProjectReadMore();
  initProjectScrollHighlight();
  initActiveNavHighlight();
  initCertLightbox();
  initExploreScrollMemory();

  // Background canvas + hero 2D portrait + lazy 3D Head Guide + Contact hanging badges + smart cursor/previews
  void import('./background').then((m) => m.initBackgroundCanvas()).catch(() => {});
  void import('./portrait').then((m) => m.initPortraitStage()).catch(() => {});
  void import('./headGuide').then((m) => m.initHeadGuide(lang)).catch(() => {});
  void import('./badges').then((m) => m.initBadges(lang)).catch(() => {});
  void import('./smartCursor').then((m) => m.initSmartCursorAndPreviews(lang)).catch(() => {});

  // Scroll animations & Journey path
  void import('./motion').then((m) => m.initScrollMotion()).catch(() => {});

  // Lazy fullscreen xterm.js terminal
  let terminalLoaded = false;
  const openTerminal = async () => {
    if (!terminalLoaded) {
      terminalLoaded = true;
      const mod = await import('../shell/runtime');
      mod.initShellRuntime(lang);
    }
    window.dispatchEvent(new CustomEvent('portfolio:terminal-open'));
  };

  document.getElementById('terminal-toggle')?.addEventListener('click', () => {
    void openTerminal();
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
