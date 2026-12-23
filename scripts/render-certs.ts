import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { chromium } from '@playwright/test';
import sharp from 'sharp';

const root = process.cwd();
const certsDir = path.join(root, 'public/certs');
const outDir = path.join(root, 'public/certs-webp');
fs.mkdirSync(outDir, { recursive: true });

const html = `<!doctype html>
<html>
<head><meta charset="utf-8"><style>body{margin:0;background:#fff;}</style></head>
<body>
<canvas id="c"></canvas>
<script type="module">
import * as pdfjsLib from '/node_modules/pdfjs-dist/build/pdf.mjs';
pdfjsLib.GlobalWorkerOptions.workerSrc = '/node_modules/pdfjs-dist/build/pdf.worker.mjs';

window.renderPdf = async (url) => {
  const doc = await pdfjsLib.getDocument({ url }).promise;
  const page = await doc.getPage(1);
  const vp1 = page.getViewport({ scale: 1 });
  const scale = Math.min(3, Math.max(1.8, 1600 / Math.max(vp1.width, 1)));
  const vp = page.getViewport({ scale });
  const canvas = document.getElementById('c');
  canvas.width = Math.floor(vp.width);
  canvas.height = Math.floor(vp.height);
  const ctx = canvas.getContext('2d');
  await page.render({ canvasContext: ctx, viewport: vp }).promise;
  return canvas.toDataURL('image/png');
};
</script>
</body>
</html>`;

async function main() {
  const files = fs.readdirSync(certsDir);
  const pdfs: string[] = [];

  for (const file of files) {
    const ext = path.extname(file).toLowerCase();
    const base = path.basename(file, ext);
    const outPath = path.join(outDir, `${base}.webp`);

    if (ext === '.pdf') {
      pdfs.push(file);
    } else if (ext === '.png' || ext === '.jpg' || ext === '.jpeg') {
      await sharp(path.join(certsDir, file))
        .resize({ width: 1600, withoutEnlargement: true })
        .webp({ quality: 92 })
        .toFile(outPath);
      console.log(`Converted ${file} -> ${base}.webp`);
    }
  }

  if (pdfs.length === 0) return;

  const server = http.createServer((req, res) => {
    const u = new URL(req.url || '/', 'http://127.0.0.1');
    if (u.pathname === '/render') {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(html);
      return;
    }
    const fp = path.join(root, u.pathname.replace(/^\/+/, ''));
    if (fs.existsSync(fp) && fs.statSync(fp).isFile()) {
      const ext = path.extname(fp).toLowerCase();
      const ct =
        ext === '.mjs' || ext === '.js'
          ? 'application/javascript'
          : ext === '.pdf'
            ? 'application/pdf'
            : 'application/octet-stream';
      res.writeHead(200, { 'Content-Type': ct });
      fs.createReadStream(fp).pipe(res);
    } else {
      res.writeHead(404);
      res.end();
    }
  });

  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', () => resolve()));
  const addr = server.address();
  const port = typeof addr === 'object' && addr ? addr.port : 0;

  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto(`http://127.0.0.1:${port}/render`);

  for (const file of pdfs) {
    const base = path.basename(file, '.pdf');
    const outPath = path.join(outDir, `${base}.webp`);
    const dataUrl = await page.evaluate(
      (u) => (window as unknown as { renderPdf: (s: string) => Promise<string> }).renderPdf(u),
      `/public/certs/${file}`
    );
    const b64 = dataUrl.replace(/^data:image\/png;base64,/, '');
    await sharp(Buffer.from(b64, 'base64')).webp({ quality: 92 }).toFile(outPath);
    console.log(`Rendered ${file} -> ${base}.webp`);
  }

  await browser.close();
  server.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
