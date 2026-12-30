import fs from 'node:fs';
import path from 'node:path';
import entriesRaw from '../data/entries.json';
import identityRaw from '../data/identity.json';
import enRaw from '../data/i18n/en.json';
import frRaw from '../data/i18n/fr.json';
import uiEnRaw from '../data/i18n/ui.en.json';
import uiFrRaw from '../data/i18n/ui.fr.json';
import {
  EntriesFileSchema,
  EntryTextsMapSchema,
  IdentitySchema,
  FORBIDDEN_TERMS,
  PLAIN_PHONE,
  type Entry,
  type EntryText,
  type Identity,
  type Role,
} from '../data/schema';

export type Locale = 'en' | 'fr';
export type UiStrings = typeof uiEnRaw;

export interface ResolvedEntry extends Entry {
  text: EntryText;
  resolvedEvidence: string[];
}

export interface HeroStats {
  certsCount: number;
  rolesCount: number;
  yearsActive: number;
  editionsServed: number;
}

const PUBLIC_DIR = path.resolve(process.cwd(), 'public');

export function fileExistsInPublic(relPath: string): boolean {
  const clean = relPath.replace(/^\/+/, '');
  return fs.existsSync(path.join(PUBLIC_DIR, clean));
}

/** Path of the pre-rendered image of a certificate file. */
export function certWebp(evidence: string): string {
  return evidence.replace(/^(\/?)certs\//, '$1certs-webp/').replace(/\.(pdf|png|jpe?g)$/i, '.webp');
}

/** JSON that is safe inside a <script> element (no way to close the tag early). */
export function safeJson(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
}

export function getIdentity(): Identity {
  return IdentitySchema.parse(identityRaw);
}

export function getEntries(): Entry[] {
  return EntriesFileSchema.parse(entriesRaw);
}

export function getEntryTexts(lang: Locale): Record<string, EntryText> {
  const raw = lang === 'fr' ? frRaw : enRaw;
  return EntryTextsMapSchema.parse(raw);
}

export function getUi(lang: Locale): UiStrings {
  return (lang === 'fr' ? uiFrRaw : uiEnRaw) as UiStrings;
}

export function getResolvedEntries(
  lang: Locale,
  options: { includeNeedsDetails?: boolean } = {}
): ResolvedEntry[] {
  const entries = getEntries();
  const texts = getEntryTexts(lang);
  const includeNeedsDetails = options.includeNeedsDetails ?? false;

  return entries
    .filter((e) => !e.hidden && (includeNeedsDetails || e.status !== 'needs-details'))
    .map((entry) => {
      const text = texts[entry.id];
      if (!text) {
        throw new Error(`Missing ${lang} translation for entry id "${entry.id}"`);
      }
      const resolvedEvidence: string[] = [];
      for (const ev of entry.evidence ?? []) {
        if (fileExistsInPublic(ev)) {
          resolvedEvidence.push(`/${ev.replace(/^\/+/, '')}`);
        }
      }
      if (entry.evidenceSlot && fileExistsInPublic(entry.evidenceSlot)) {
        resolvedEvidence.push(`/${entry.evidenceSlot.replace(/^\/+/, '')}`);
      }
      return {
        ...entry,
        text,
        resolvedEvidence,
      };
    });
}

export function computeHeroStats(now: Date = new Date()): HeroStats {
  const entries = getEntries().filter((e) => e.status === 'verified');
  const identity = getIdentity();

  const certSet = new Set<string>();
  const roleSet = new Set<Role>();
  const editionSet = new Set<string>();

  for (const e of entries) {
    for (const ev of e.evidence ?? []) {
      if (fileExistsInPublic(ev)) {
        certSet.add(ev);
      }
    }
    // 'participant' marks programmes such as A2SV, which are not olympiads.
    for (const r of [e.role, ...(e.roles ?? [])]) {
      if (r && r !== 'participant') roleSet.add(r);
    }
    if (
      e.editionYear &&
      (e.kind === 'competition' || e.kind === 'experience') &&
      (e.role !== 'contestant' || (e.roles && e.roles.some((r) => r !== 'contestant')))
    ) {
      editionSet.add(e.event ?? e.id);
    }
  }

  const [startYearStr, startMonthStr] = identity.olympiadStart.split('-');
  const startYear = Number(startYearStr);
  const startMonth = Number(startMonthStr);
  const months = (now.getFullYear() - startYear) * 12 + (now.getMonth() + 1 - startMonth);
  const yearsActive = Math.max(1, Math.floor(months / 12));

  return {
    certsCount: certSet.size,
    rolesCount: roleSet.size,
    yearsActive,
    editionsServed: editionSet.size,
  };
}

export function validateAllData(): string[] {
  const errors: string[] = [];
  const entries = getEntries();
  const en = getEntryTexts('en');
  const fr = getEntryTexts('fr');
  getIdentity();

  const ids = new Set<string>();
  for (const e of entries) {
    if (ids.has(e.id)) {
      errors.push(`Duplicate entry id: ${e.id}`);
    }
    ids.add(e.id);
    if (!en[e.id]) errors.push(`Missing EN text for entry: ${e.id}`);
    if (!fr[e.id]) errors.push(`Missing FR text for entry: ${e.id}`);

    for (const ev of e.evidence ?? []) {
      if (!fileExistsInPublic(ev)) {
        errors.push(`Missing evidence file in public/: ${ev} (entry ${e.id})`);
      }
    }
  }

  for (const key of Object.keys(en)) {
    if (!ids.has(key)) errors.push(`Orphan EN text key: ${key}`);
  }
  for (const key of Object.keys(fr)) {
    if (!ids.has(key)) errors.push(`Orphan FR text key: ${key}`);
  }

  // UI key parity
  const collectKeys = (obj: Record<string, unknown>, prefix = ''): string[] => {
    const out: string[] = [];
    for (const [k, v] of Object.entries(obj)) {
      const p = prefix ? `${prefix}.${k}` : k;
      if (v && typeof v === 'object' && !Array.isArray(v)) {
        out.push(...collectKeys(v as Record<string, unknown>, p));
      } else {
        out.push(p);
      }
    }
    return out;
  };
  const enUiKeys = new Set(collectKeys(uiEnRaw as Record<string, unknown>));
  const frUiKeys = new Set(collectKeys(uiFrRaw as Record<string, unknown>));
  for (const k of enUiKeys) {
    if (!frUiKeys.has(k)) errors.push(`UI key missing in ui.fr.json: ${k}`);
  }
  for (const k of frUiKeys) {
    if (!enUiKeys.has(k)) errors.push(`UI key missing in ui.en.json: ${k}`);
  }

  // Forbidden terms check across data files
  // (data, UI copy and the terminal's own strings)
  const shellDir = path.resolve(process.cwd(), 'src/shell');
  const sources: Record<string, string> = {
    'entries.json': JSON.stringify(entries),
    'en.json': JSON.stringify(en),
    'fr.json': JSON.stringify(fr),
    'identity.json': JSON.stringify(identityRaw),
    'ui.en.json': JSON.stringify(uiEnRaw),
    'ui.fr.json': JSON.stringify(uiFrRaw),
  };
  for (const file of fs.readdirSync(shellDir).filter((f) => f.endsWith('.ts'))) {
    sources[`shell/${file}`] = fs.readFileSync(path.join(shellDir, file), 'utf8');
  }
  for (const [name, text] of Object.entries(sources)) {
    const lower = text.toLowerCase();
    for (const term of FORBIDDEN_TERMS) {
      if (lower.includes(term)) errors.push(`Forbidden term in ${name}: "${term}"`);
    }
    if (PLAIN_PHONE.test(text)) errors.push(`Plain-text phone number in ${name}`);
  }

  // Every certificate needs its pre-rendered image for the gallery and previews
  for (const e of entries) {
    for (const ev of e.evidence ?? []) {
      if (!fileExistsInPublic(certWebp(ev))) {
        errors.push(`Missing ${certWebp(ev)}: run "npx tsx scripts/render-certs.ts"`);
      }
    }
  }

  return errors;
}
