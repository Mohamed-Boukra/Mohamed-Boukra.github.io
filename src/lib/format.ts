export type Locale = 'en' | 'fr';

export function formatYearMonth(value: string | undefined, lang: Locale): string {
  if (!value) return '';
  if (value === 'present') {
    return lang === 'fr' ? 'présent' : 'present';
  }
  if (/^\d{4}$/.test(value)) {
    return value;
  }
  const match = /^(\d{4})-(\d{2})$/.exec(value);
  if (!match) return value;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const date = new Date(Date.UTC(year, month - 1, 1));
  return new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-US', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function formatDateRange(start: string | undefined, end: string | undefined, lang: Locale): string {
  if (!start && !end) return '';
  const s = formatYearMonth(start, lang);
  const e = formatYearMonth(end, lang);
  if (s && e && s !== e) return `${s} – ${e}`;
  return s || e;
}

export function shortHash(id: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < id.length; i++) {
    h ^= id.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(7, '0').slice(0, 7);
}
