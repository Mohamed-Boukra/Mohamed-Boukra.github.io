export function decodeBase64Utf8(b64: string): string {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function initThemeToggle(onDiscovery?: (id: string) => void): void {
  const btn = document.getElementById('theme-toggle') as HTMLButtonElement | null;
  if (!btn) return;

  const syncIcon = () => {
    const current = document.documentElement.getAttribute('data-theme') === 'ink' ? 'ink' : 'paper';
    const lightIcon = btn.dataset.lightIcon ?? '☀';
    const darkIcon = btn.dataset.darkIcon ?? '☾';
    btn.textContent = current === 'ink' ? lightIcon : darkIcon;
    btn.setAttribute('aria-pressed', current === 'ink' ? 'true' : 'false');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', current === 'ink' ? '#0B1018' : '#F4F2EC');
  };

  syncIcon();

  btn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') === 'ink' ? 'ink' : 'paper';
    const next = current === 'ink' ? 'paper' : 'ink';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('theme', next);
    } catch {
      // ignore
    }
    syncIcon();
    onDiscovery?.('theme');
  });
}

export function initCompetitionFilter(): void {
  const pills = document.querySelectorAll<HTMLButtonElement>('[data-role-filter]');
  const rows = document.querySelectorAll<HTMLElement>('#competitions-ledger .ledger-row');
  if (pills.length === 0 || rows.length === 0) return;

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const role = pill.dataset.roleFilter ?? 'all';
      pills.forEach((p) => p.setAttribute('aria-pressed', p === pill ? 'true' : 'false'));
      rows.forEach((row) => {
        if (role === 'all' || row.dataset.role === role) {
          row.hidden = false;
        } else {
          row.hidden = true;
        }
      });
    });
  });
}

export function initAuthorActions(): void {
  const copyBtn = document.getElementById('copy-email-btn') as HTMLButtonElement | null;
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email ?? '';
      const def = copyBtn.dataset.defaultLabel ?? 'copy email';
      const copied = copyBtn.dataset.copiedLabel ?? 'copied!';
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = `[ ${copied} ]`;
        setTimeout(() => {
          copyBtn.textContent = `[ ${def} ]`;
        }, 1800);
      } catch {
        copyBtn.textContent = `[ ${email} ]`;
      }
    });
  }

  const revealBtn = document.getElementById('reveal-phone-btn') as HTMLButtonElement | null;
  const phoneSlot = document.getElementById('phone-slot');
  if (revealBtn && phoneSlot) {
    revealBtn.addEventListener('click', () => {
      const b64 = revealBtn.dataset.phoneB64 ?? '';
      const phone = decodeBase64Utf8(b64);
      const link = document.createElement('a');
      link.href = `tel:${phone.replace(/\s+/g, '')}`;
      link.textContent = phone;
      phoneSlot.replaceChildren(link);
    });
  }
}

export function scrollToHashSection(): void {
  const hash = window.location.hash;
  if (!hash) return;
  const id = hash.replace(/^#\/?/, '');
  if (!id) return;
  const target = document.getElementById(id);
  if (target) {
    target.scrollIntoView({ block: 'start' });
  }
}

export function initScrollSpyAndHash(): void {
  const sections = Array.from(document.querySelectorAll<HTMLElement>('.man-section'));
  const tocLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-section-link]'));
  const statusLine = document.getElementById('status-line');

  const setActive = (id: string, line: string) => {
    tocLinks.forEach((a) => {
      a.setAttribute('aria-current', a.dataset.sectionLink === id ? 'true' : 'false');
    });
    if (statusLine) {
      const tpl = statusLine.dataset.template ?? 'Ln {line}, Col 1';
      statusLine.textContent = tpl.replace('{line}', line);
    }
  };

  if ('IntersectionObserver' in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            setActive(el.id, el.dataset.line ?? '1');
            break;
          }
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
  }

  window.addEventListener('hashchange', scrollToHashSection);
  scrollToHashSection();
}

export function initLangToggleSync(): void {
  const link = document.getElementById('lang-toggle') as HTMLAnchorElement | null;
  if (!link) return;

  link.addEventListener('click', (e) => {
    const targetLang = link.dataset.targetLang;
    if (targetLang) {
      try {
        localStorage.setItem('lang', targetLang);
      } catch {
        // ignore
      }
    }
    const baseHref = link.getAttribute('href') ?? '/';
    const hash = window.location.hash;
    if (hash) {
      e.preventDefault();
      window.location.href = `${baseHref}${hash}`;
    }
  });
}
