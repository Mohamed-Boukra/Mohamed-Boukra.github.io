import type { Locale } from './app';

export function initSmartCursorAndPreviews(lang: Locale): void {
  const reduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer =
    window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Smart cursor label (desktop fine-pointer only; never hides system cursor)
  if (finePointer && !reduced) {
    const pill = document.createElement('div');
    pill.className = 'smart-cursor-label';
    pill.hidden = true;
    document.body.appendChild(pill);

    const LABELS: Record<'en' | 'fr', Record<string, string>> = {
      en: { open: 'open', copy: 'copy', drag: 'drag' },
      fr: { open: 'ouvrir', copy: 'copier', drag: 'glisser' },
    };

    const getTag = (target: EventTarget | null): string | null => {
      if (!(target instanceof HTMLElement)) return null;
      const badge = target.closest<HTMLElement>('[data-badge-kind]');
      if (badge) {
        if (badge.dataset.badgeKind === 'email' && target.closest('.badge-flip-btn')) return 'copy';
        if (target.closest('.badges-rack.is-physics')) return 'drag';
      }
      if (target.closest('a[target="_blank"], [data-cert-src], [data-explore-entrance]')) return 'open';
      return null;
    };

    window.addEventListener(
      'pointermove',
      (e) => {
        const key = getTag(e.target);
        if (!key) {
          pill.hidden = true;
          return;
        }
        pill.textContent = LABELS[lang][key] ?? key;
        pill.style.left = `${Math.min(window.innerWidth - 74, e.clientX + 16)}px`;
        pill.style.top = `${Math.min(window.innerHeight - 36, e.clientY + 14)}px`;
        pill.hidden = false;
      },
      { passive: true }
    );
    window.addEventListener('pointerdown', () => (pill.hidden = true), { passive: true });
    window.addEventListener('scroll', () => (pill.hidden = true), { passive: true });
  }

  // Hover & focus certificate previews (desktop only; phones tap to open lightbox)
  if (!finePointer) return;

  const preview = document.createElement('div');
  preview.className = 'cert-hover-preview';
  preview.hidden = true;
  const img = document.createElement('img');
  img.alt = '';
  preview.appendChild(img);
  document.body.appendChild(preview);
  window.addEventListener('scroll', () => (preview.hidden = true), { passive: true });

  const toPreviewWebp = (src: string) =>
    src.replace(/^\/certs\//, '/certs-webp/').replace(/\.(pdf|png|jpe?g)$/i, '.webp');

  const positionBox = (x: number, y: number) => {
    const w = 224;
    const h = 158;
    const left = Math.max(12, Math.min(window.innerWidth - w - 12, x + 18));
    const top = Math.max(12, Math.min(window.innerHeight - h - 12, y - h - 12));
    preview.style.left = `${left}px`;
    preview.style.top = `${top}px`;
  };

  document.querySelectorAll<HTMLAnchorElement>('[data-cert-src]').forEach((el) => {
    const src = el.getAttribute('data-cert-src');
    if (!src) return;
    const webp = toPreviewWebp(src);

    el.addEventListener('pointerenter', (e) => {
      img.src = webp;
      positionBox(e.clientX, e.clientY);
      preview.hidden = false;
    });
    el.addEventListener('pointermove', (e) => positionBox(e.clientX, e.clientY));
    el.addEventListener('pointerleave', () => {
      preview.hidden = true;
    });
    el.addEventListener('focus', () => {
      const r = el.getBoundingClientRect();
      img.src = webp;
      positionBox(r.left, r.top);
      preview.hidden = false;
    });
    el.addEventListener('blur', () => {
      preview.hidden = true;
    });
  });
}
