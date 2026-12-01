import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const distDir = path.resolve(process.cwd(), 'dist');

function gzipSize(filePath: string): number {
  const buf = fs.readFileSync(filePath);
  return zlib.gzipSync(buf, { level: 9 }).length;
}

function walk(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

const files = walk(distDir);
const enHtml = path.join(distDir, 'en/index.html');
const cssFiles = files.filter((f) => f.endsWith('.css') && !f.includes('shell'));
const jsFiles = files.filter((f) => f.endsWith('.js'));

const htmlGz = gzipSize(enHtml);
const cssGz = cssFiles.reduce((acc, f) => acc + gzipSize(f), 0);

// Shell chunk is the largest lazy-loaded runtime chunk (excluding fonts)
const jsEntries = jsFiles.map((f) => ({
  name: path.relative(distDir, f),
  gz: gzipSize(f),
}));

const totalInitialGz = htmlGz + cssGz + jsEntries.filter((j) => !j.name.includes('runtime')).reduce((a, b) => a + b.gz, 0);
const shellChunkGz = jsEntries.filter((j) => j.name.includes('runtime')).reduce((a, b) => a + b.gz, 0);

console.log(`Initial HTML (en): ${(htmlGz / 1024).toFixed(2)} KB gz`);
console.log(`Initial CSS: ${(cssGz / 1024).toFixed(2)} KB gz`);
for (const j of jsEntries) {
  console.log(`JS ${j.name}: ${(j.gz / 1024).toFixed(2)} KB gz`);
}
console.log(`Total initial (HTML + CSS + initial JS): ${(totalInitialGz / 1024).toFixed(2)} KB gz (budget <= 120 KB)`);
console.log(`Shell chunk: ${(shellChunkGz / 1024).toFixed(2)} KB gz (budget <= 60 KB)`);

if (totalInitialGz > 120 * 1024) {
  console.error('BUDGET EXCEEDED: initial bundle > 120 KB gzipped');
  process.exit(1);
}
if (shellChunkGz > 60 * 1024) {
  console.error('BUDGET EXCEEDED: shell chunk > 60 KB gzipped');
  process.exit(1);
}
console.log('Performance budgets OK.');
