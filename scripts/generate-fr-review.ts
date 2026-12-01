import fs from 'node:fs';
import path from 'node:path';
import fr from '../src/data/i18n/fr.json';
import uiFr from '../src/data/i18n/ui.fr.json';
import identity from '../src/data/identity.json';
import puzzles from '../src/data/puzzles.json';

const review = {
  _note: 'Generated list of all French strings for owner proofreading. Edit src/data/i18n/fr.json, ui.fr.json, puzzles.json, or identity.json.',
  identity: {
    location: identity.location.fr,
    languagesSpoken: identity.languagesSpoken.fr,
    interests: identity.interests.fr,
  },
  entries: fr,
  ui: uiFr,
  puzzles: puzzles.map((p) => ({ id: p.id, fr: p.fr })),
};

const outPath = path.resolve(process.cwd(), 'src/data/i18n/fr.review.json');
fs.writeFileSync(outPath, JSON.stringify(review, null, 2) + '\n', 'utf8');
console.log(`Wrote ${outPath}`);
