import fs from 'node:fs';
import path from 'node:path';
import en from '../src/data/i18n/en.json';
import fr from '../src/data/i18n/fr.json';

const out: Record<string, { en: unknown; fr: unknown }> = {};
for (const key of Object.keys(en)) {
  out[key] = {
    en: (en as Record<string, unknown>)[key],
    fr: (fr as Record<string, unknown>)[key],
  };
}

const outPath = path.resolve(process.cwd(), 'src/data/i18n/fr.review.json');
fs.writeFileSync(outPath, `${JSON.stringify(out, null, 2)}\n`, 'utf8');
console.log(`Wrote ${outPath} (${Object.keys(out).length} entries)`);
