import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from '@playwright/test';
import { PLAIN_PHONE } from '../src/data/schema';

async function main() {
  const pdfjsDir = path.resolve(process.cwd(), 'node_modules/pdfjs-dist/build');
  const html = `<!doctype html>
<html><body>
<script type="module">
import * as pdfjsLib from '/pdf.mjs';
pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.mjs';

window.__renderPdfFirstPage = async (url) => {
  const doc = await pdfjsLib.getDocument({ url }).promise;
  const page = await doc.getPage(1);
  const vp = page.getViewport({ scale: 0.7 });
  const canvas = document.createElement('canvas');
  canvas.width = vp.width;
  canvas.height = vp.height;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  await page.render({ canvasContext: ctx, viewport: vp }).promise;
  // The thumbnail sits on the main page, where the number must stay hidden until it is asked for
  const phone = new RegExp(${JSON.stringify(PLAIN_PHONE.source)});
  ctx.fillStyle = '#ffffff';
  for (const item of (await page.getTextContent()).items) {
    const hit = phone.exec(item.str ?? '');
    if (!hit) continue;
    const char = item.width / item.str.length;
    const [x, y] = vp.convertToViewportPoint(item.transform[4] + char * (hit.index - 1), item.transform[5]);
    const h = (item.height || 10) * vp.scale;
    ctx.fillRect(x, y - h * 1.1, char * (hit[0].length + 2) * vp.scale, h * 1.5);
  }
  return canvas.toDataURL('image/webp', 0.88);
};
</script>
</body></html>`;

  const server = http.createServer((req, res) => {
    const url = req.url ?? '/';
    if (url === '/') {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(html);
    } else if (url === '/pdf.mjs' || url === '/pdf.worker.mjs') {
      res.writeHead(200, { 'Content-Type': 'application/javascript' });
      fs.createReadStream(path.join(pdfjsDir, url.slice(1))).pipe(res);
    } else if (url.endsWith('.pdf')) {
      const f = path.resolve(process.cwd(), 'public', url.slice(1));
      res.writeHead(200, { 'Content-Type': 'application/pdf' });
      fs.createReadStream(f).pipe(res);
    } else {
      res.writeHead(404);
      res.end();
    }
  });

  await new Promise<void>((r) => server.listen(0, '127.0.0.1', r));
  const addr = server.address();
  const port = typeof addr === 'object' && addr ? addr.port : 4398;

  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.goto(`http://127.0.0.1:${port}/`);
    await page.waitForFunction(() => typeof (window as unknown as { __renderPdfFirstPage?: unknown }).__renderPdfFirstPage === 'function');

    for (const lang of ['en', 'fr']) {
      const dataUrl = await page.evaluate(async (u) => {
        // @ts-expect-error injected
        return await window.__renderPdfFirstPage(u);
      }, `/Mohamed_Boukra_CV_${lang}.pdf`);
      const outPath = path.resolve(process.cwd(), `public/images/cv-preview-${lang}.webp`);
      fs.writeFileSync(outPath, Buffer.from(dataUrl.replace(/^data:image\/webp;base64,/, ''), 'base64'));
      console.log(`Generated ${outPath} (${(fs.statSync(outPath).size / 1024).toFixed(1)} KB)`);
    }
  } finally {
    await browser.close();
    server.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
