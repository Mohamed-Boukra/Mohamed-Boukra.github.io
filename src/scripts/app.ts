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

function initContactActions(lang: Locale): void {
  const copyBtn = document.getElementById('copy-email-btn');
  copyBtn?.addEventListener('click', async () => {
    const email = copyBtn.getAttribute('data-email');
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // fallback
    }
    const copiedLabel = copyBtn.getAttribute('data-label-copied') ?? 'Copied';
    const copyLabel = copyBtn.getAttribute('data-label-copy') ?? 'Copy email';
    copyBtn.textContent = copiedLabel;
    window.setTimeout(() => {
      copyBtn.textContent = copyLabel;
    }, 2000);
  });

  // Reveal phone -> becomes Copy button
  const phoneBtn = document.getElementById('reveal-phone-btn');
  const phoneOut = document.getElementById('phone-output');
  let revealedPhone = '';
  phoneBtn?.addEventListener('click', async () => {
    if (!revealedPhone) {
      const b64 = phoneBtn.getAttribute('data-phone-b64');
      if (!b64 || !phoneOut) return;
      try {
        revealedPhone = atob(b64);
        phoneOut.textContent = revealedPhone;
        phoneOut.hidden = false;
        phoneBtn.textContent = phoneBtn.getAttribute('data-label-copy') ?? 'Copy';
      } catch {
        // ignore
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(revealedPhone);
      const orig = phoneBtn.getAttribute('data-label-copy') ?? 'Copy';
      phoneBtn.textContent = phoneBtn.getAttribute('data-label-copied') ?? 'Copied';
      window.setTimeout(() => {
        phoneBtn.textContent = orig;
      }, 2000);
    } catch {
      // ignore
    }
  });

  // Live Algiers local time
  const timeEl = document.getElementById('algiers-time');
  if (timeEl) {
    const fmt = () => {
      timeEl.textContent = new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-GB', {
        timeZone: 'Africa/Algiers',
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date());
    };
    fmt();
    window.setInterval(fmt, 30000);
  }

  // Connection builder
  const builder = document.getElementById('contact-builder');
  const reasonBtns = document.querySelectorAll<HTMLButtonElement>('[data-reason]');
  const subjectInput = document.getElementById('cb-subject') as HTMLInputElement | null;
  const bodyInput = document.getElementById('cb-body') as HTMLTextAreaElement | null;
  const sendLink = document.getElementById('cb-send') as HTMLAnchorElement | null;
  const edge = document.getElementById('cb-edge');

  if (builder && subjectInput && bodyInput && sendLink) {
    const email = builder.getAttribute('data-email') ?? 'mohamed.boukra@ensia.edu.dz';
    const templates: Record<'en' | 'fr', Record<string, { s: string; b: string }>> = {
      en: {
        internship: {
          s: 'AI Engineering Internship Inquiry',
          b: 'Hi Mohamed,\n\nI saw your work at ENSIA and would like to discuss an AI engineering internship opportunity.\n\nBest,',
        },
        research: {
          s: 'Research Collaboration',
          b: 'Hi Mohamed,\n\nI would love to connect regarding a research collaboration in AI or combinatorics.\n\nBest,',
        },
        olympiad: {
          s: 'Olympiad Collaboration',
          b: 'Hi Mohamed,\n\nReaching out regarding olympiad training, problem selection, or external relations.\n\nBest,',
        },
        hello: {
          s: 'Hello from your portfolio',
          b: 'Hi Mohamed,\n\nJust wanted to say hello and connect!\n\nBest,',
        },
      },
      fr: {
        internship: {
          s: 'Opportunité de stage en ingénierie IA',
          b: 'Bonjour Mohamed,\n\nJ’ai découvert votre parcours à l’ENSIA et j’aimerais échanger au sujet d’un stage en IA.\n\nCordialement,',
        },
        research: {
          s: 'Collaboration de recherche',
          b: 'Bonjour Mohamed,\n\nJe souhaite vous contacter au sujet d’une collaboration en IA ou en mathématiques.\n\nCordialement,',
        },
        olympiad: {
          s: 'Collaboration olympiades',
          b: 'Bonjour Mohamed,\n\nJe vous écris concernant l’entraînement ou l’organisation des olympiades.\n\nCordialement,',
        },
        hello: {
          s: 'Bonjour depuis votre portfolio',
          b: 'Bonjour Mohamed,\n\nUn simple message pour prendre contact !\n\nCordialement,',
        },
      },
    };

    const syncMailto = () => {
      const s = encodeURIComponent(subjectInput.value);
      const b = encodeURIComponent(bodyInput.value);
      sendLink.href = `mailto:${email}?subject=${s}&body=${b}`;
    };

    reasonBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-reason') ?? 'hello';
        const tpl = templates[lang][key] ?? templates[lang].hello!;
        reasonBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        subjectInput.value = tpl.s;
        bodyInput.value = tpl.b;
        edge?.classList.add('is-linked');
        syncMailto();
      });
    });

    subjectInput.addEventListener('input', syncMailto);
    bodyInput.addEventListener('input', syncMailto);
    syncMailto();
  }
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
