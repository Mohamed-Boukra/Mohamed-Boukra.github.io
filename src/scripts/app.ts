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
    setTheme(getTheme() === 'dark' ? 'light' : 'dark');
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
  };

  toggle.addEventListener('click', () => {
    setOpen(Boolean(drawer.hidden));
  });

  drawer.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => setOpen(false));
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

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const role = btn.getAttribute('data-role-filter') ?? 'all';
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));

      items.forEach((item) => {
        const roles = (item.getAttribute('data-comp-roles') ?? '').split(/\s+/).filter(Boolean);
        item.hidden = role !== 'all' && !roles.includes(role);
      });

      groups.forEach((group) => {
        const visible = group.querySelectorAll('[data-comp-roles]:not([hidden])').length;
        group.hidden = visible === 0;
      });
    });
  });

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

function initProjectCaseFiles(): void {
  const root = document.getElementById('project-case-files');
  if (!root) return;

  const indexBtns = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-case-select]'));
  const panels = Array.from(root.querySelectorAll<HTMLElement>('[data-case-panel]'));

  const selectProject = (id: string) => {
    const activeBtn = indexBtns.find((b) => b.dataset.caseSelect === id) ?? indexBtns[0];
    if (!activeBtn) return;
    const activeId = activeBtn.dataset.caseSelect ?? '';
    const activeTags = new Set((activeBtn.dataset.caseTags ?? '').split(',').filter(Boolean));

    indexBtns.forEach((b) => {
      const sel = b.dataset.caseSelect === activeId;
      b.classList.toggle('is-selected', sel);
      b.setAttribute('aria-selected', String(sel));
      b.querySelectorAll<HTMLElement>('[data-tag]').forEach((tagEl) => {
        const tag = tagEl.dataset.tag ?? '';
        tagEl.classList.toggle('is-shared', !sel && activeTags.has(tag));
      });
    });

    panels.forEach((p) => {
      p.classList.toggle('is-active', p.dataset.casePanel === activeId);
    });
  };

  indexBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.caseSelect;
      if (id) selectProject(id);
    });
  });

  // 4-tab switching + interactive pipeline hover/focus/click inside each case panel
  panels.forEach((panel) => {
    const tabBtns = Array.from(panel.querySelectorAll<HTMLButtonElement>('[data-tab-btn]'));
    const tabPanes = Array.from(panel.querySelectorAll<HTMLElement>('[data-tab-pane]'));

    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.tabBtn;
        tabBtns.forEach((b) => {
          const on = b === btn;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-selected', String(on));
        });
        tabPanes.forEach((pane) => {
          pane.classList.toggle('is-active', pane.dataset.tabPane === key);
        });
      });
    });

    const pipeBox = panel.querySelector<HTMLElement>('[data-pipeline-box]');
    if (pipeBox) {
      const pipeBtns = Array.from(pipeBox.querySelectorAll<HTMLButtonElement>('[data-pipe-detail]'));
      const pipeOut = pipeBox.querySelector<HTMLElement>('[data-pipe-output]');
      const activatePipe = (btn: HTMLButtonElement) => {
        pipeBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        if (pipeOut) pipeOut.textContent = btn.dataset.pipeDetail ?? '';
      };
      pipeBtns.forEach((b) => {
        b.addEventListener('mouseenter', () => activatePipe(b));
        b.addEventListener('focus', () => activatePipe(b));
        b.addEventListener('click', () => activatePipe(b));
      });
    }
  });

  // Support deep links like #project-exam-scheduler
  const syncFromHash = () => {
    const h = window.location.hash;
    if (h.startsWith('#project-')) {
      const pid = h.replace('#project-', '');
      if (indexBtns.some((b) => b.dataset.caseSelect === pid)) {
        selectProject(pid);
      }
    }
  };
  syncFromHash();
  window.addEventListener('hashchange', syncFromHash);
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
  // Save scrollY when entering an explore page
  document.querySelectorAll<HTMLAnchorElement>('[data-explore-entrance]').forEach((link) => {
    link.addEventListener('click', () => {
      try {
        sessionStorage.setItem('exploreScrollY', String(window.scrollY));
      } catch {
        // ignore
      }
    });
  });

  // Restore exact scrollY if returning from explore
  try {
    const saved = sessionStorage.getItem('exploreScrollY');
    if (saved && sessionStorage.getItem('returningFromExplore') === '1') {
      sessionStorage.removeItem('returningFromExplore');
      sessionStorage.removeItem('exploreScrollY');
      const y = Number(saved);
      if (Number.isFinite(y)) {
        window.requestAnimationFrame(() => window.scrollTo(0, y));
      }
    }
  } catch {
    // ignore
  }
}

export function initApp(lang: Locale): void {
  document.documentElement.classList.add('js-ready');
  initLogoIntro();
  initThemeToggle();
  initLangSwitch();
  initMobileNav();
  initJourneyToggles();
  initCompetitionFilter();
  initProjectReadMore();
  initProjectCaseFiles();
  initActiveNavHighlight();
  initCertLightbox();
  initExploreScrollMemory();

  // Background canvas + hero 2D portrait + lazy 3D Head Guide + Contact hanging badges
  void import('./background').then((m) => m.initBackgroundCanvas()).catch(() => {});
  void import('./portrait').then((m) => m.initPortraitStage()).catch(() => {});
  void import('./headGuide').then((m) => m.initHeadGuide(lang)).catch(() => {});
  void import('./badges').then((m) => m.initBadges(lang)).catch(() => {});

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
