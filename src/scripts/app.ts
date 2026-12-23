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
    // Start with first stage expanded, others collapsed on JS load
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
}

function initCompetitionFilter(): void {
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-role-filter]');
  const items = document.querySelectorAll<HTMLElement>('[data-comp-role]');
  const groups = document.querySelectorAll<HTMLElement>('[data-comp-year-group]');
  if (buttons.length === 0) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const role = btn.getAttribute('data-role-filter') ?? 'all';
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));

      items.forEach((item) => {
        const itemRole = item.getAttribute('data-comp-role') ?? '';
        item.hidden = role !== 'all' && itemRole !== role;
      });

      groups.forEach((group) => {
        const visible = group.querySelectorAll('[data-comp-role]:not([hidden])').length;
        group.hidden = visible === 0;
      });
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

function initContactActions(): void {
  const copyBtn = document.getElementById('copy-email-btn');
  copyBtn?.addEventListener('click', async () => {
    const email = copyBtn.getAttribute('data-email');
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // fallback: ignore
    }
    const copiedLabel = copyBtn.getAttribute('data-label-copied') ?? 'Copied';
    const copyLabel = copyBtn.getAttribute('data-label-copy') ?? 'Copy email';
    copyBtn.textContent = copiedLabel;
    window.setTimeout(() => {
      copyBtn.textContent = copyLabel;
    }, 2000);
  });

  const phoneBtn = document.getElementById('reveal-phone-btn');
  const phoneOut = document.getElementById('phone-output');
  phoneBtn?.addEventListener('click', () => {
    const b64 = phoneBtn.getAttribute('data-phone-b64');
    if (!b64 || !phoneOut) return;
    try {
      const decoded = atob(b64);
      phoneOut.textContent = decoded;
      phoneOut.hidden = false;
      phoneBtn.hidden = true;
    } catch {
      // ignore
    }
  });
}

export function initApp(lang: Locale): void {
  document.documentElement.classList.add('js-ready');
  initLogoIntro();
  initThemeToggle();
  initLangSwitch();
  initMobileNav();
  initJourneyToggles();
  initCompetitionFilter();
  initCertLightbox();
  initContactActions();

  // Background canvas + hero 2D portrait + lazy Contact 3D head
  void import('./background').then((m) => m.initBackgroundCanvas()).catch(() => {});
  void import('./portrait').then((m) => m.initPortraitStage()).catch(() => {});
  void import('./contactHead').then((m) => m.initContactHeadLazy()).catch(() => {});

  // Phase 4: Scroll animations & Journey path
  void import('./motion').then((m) => m.initScrollMotion()).catch(() => {});

  // Phase 5: Lazy terminal drawer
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
