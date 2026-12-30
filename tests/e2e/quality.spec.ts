import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { FORBIDDEN_TERMS, PLAIN_PHONE } from '../../src/data/schema';

const PAGES = ['/en/', '/fr/', '/en/cv/', '/fr/cv/', '/en/explore/certificates/', '/fr/explore/certificates/', '/404.html'];

test.describe('Served HTML', () => {
  test('no page carries a readable phone number or a forbidden term, and each has a CSP', async ({ request }) => {
    for (const route of PAGES) {
      const html = await (await request.get(route)).text();
      expect(html, route).not.toMatch(PLAIN_PHONE);
      for (const term of FORBIDDEN_TERMS) expect(html.toLowerCase(), route).not.toContain(term);
      expect(html, route).toContain('Content-Security-Policy');
    }
  });

  test('CV files are PDFs and download from the hero', async ({ page, request }) => {
    for (const lang of ['en', 'fr']) {
      const body = await (await request.get(`/Mohamed_Boukra_CV_${lang}.pdf`)).body();
      expect(body.subarray(0, 4).toString()).toBe('%PDF');
    }
    await page.goto('/en/');
    await page.click('.cv-variant-hero [data-cv-trigger]');
    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.click('.cv-variant-hero [data-cv-download="fr"]'),
    ]);
    expect(download.suggestedFilename()).toBe('Mohamed_Boukra_CV_fr.pdf');
  });
});

test.describe('Without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  for (const lang of ['en', 'fr']) {
    test(`/${lang}/ is readable`, async ({ page }) => {
      await page.goto(`/${lang}/`);
      await expect(page.locator('h1')).toBeVisible();
      await expect(page.locator('#project-bea-kyc h3')).toBeVisible();
      await expect(page.locator('#comp-igo-2023')).toBeVisible();
    });
  }
});

test('the CV page shows the number only after a click', async ({ page }) => {
  await page.goto('/en/cv/');
  await expect(page.locator('body')).not.toContainText(PLAIN_PHONE);
  await page.click('#cv-phone');
  await expect(page.locator('#cv-phone')).toContainText(PLAIN_PHONE);
});

for (const route of PAGES) {
  for (const theme of ['light', 'dark']) {
    test(`axe: ${route} ${theme}`, async ({ page }) => {
      const errors: string[] = [];
      page.on('pageerror', (e) => errors.push(e.message));
      page.on('console', (m) => {
        if (m.type() === 'error') errors.push(m.text());
      });
      await page.addInitScript((t) => localStorage.setItem('theme', t), theme);
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(route);
      await page.waitForLoadState('networkidle');
      const { violations } = await new AxeBuilder({ page }).analyze();
      const serious = violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
      expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([]);
      expect(errors).toEqual([]);
    });
  }
}

for (const [w, h] of [[320, 640], [360, 800], [430, 932], [844, 390], [1024, 768], [1920, 1080]] as const) {
  test(`no sideways scroll at ${w}x${h}`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: h });
    for (const route of ['/en/', '/fr/']) {
      await page.goto(route);
      const wide = await page.evaluate(() =>
        Array.from(document.querySelectorAll<HTMLElement>('main h1, main h2, main h3, main p, main li, main a, main button'))
          .filter((el) => el.getClientRects().length && !el.closest('.badges-rack, .visually-hidden') && el.getBoundingClientRect().right > window.innerWidth + 1)
          .map((el) => el.textContent!.trim().slice(0, 40))
      );
      expect(wide, route).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), route).toBeLessThanOrEqual(1);
      expect(await page.evaluate(() => parseFloat(getComputedStyle(document.body).fontSize))).toBeGreaterThanOrEqual(16);
    }
  });
}
