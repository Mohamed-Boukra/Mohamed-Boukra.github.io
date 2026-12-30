import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from '@playwright/test';

async function run() {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    for (const lang of ['en', 'fr'] as const) {
      const htmlPath = path.resolve(process.cwd(), `dist/${lang}/cv/index.html`);
      await page.goto(pathToFileURL(htmlPath).href, { waitUntil: 'networkidle' });
      // The printed CV carries the phone number, which the HTML only holds encoded.
      await page.evaluate(() => {
        const el = document.getElementById('cv-phone');
        if (el?.dataset.b64) el.textContent = atob(el.dataset.b64);
      });
      const outPath = path.resolve(process.cwd(), `public/Mohamed_Boukra_CV_${lang}.pdf`);
      await page.pdf({
        path: outPath,
        format: 'A4',
        printBackground: true,
        margin: { top: '12mm', bottom: '12mm', left: '13mm', right: '13mm' },
      });
      console.log(`Generated fallback PDF: ${outPath}`);
    }
  } finally {
    await browser.close();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
