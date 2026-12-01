import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';
import path from 'node:path';

test.describe('No-JS rendering', () => {
  test.use({ javaScriptEnabled: false });

  test('loads /en/ and /fr/ with JS disabled and hides plain-text phone', async ({ page }) => {
    for (const lang of ['en', 'fr']) {
      const res = await page.goto(`/${lang}/`);
      expect(res?.status()).toBe(200);
      await expect(page.locator('h1')).toBeVisible();
      const html = await page.content();
      expect(html).not.toContain('0780382896');
      expect(html).not.toContain('780 38 28 96');
      expect(html.toLowerCase()).not.toContain('gcpc');
    }
  });
});

test.describe('Interactive GUI, Shell, i18n, Theme, CV, and Accessibility', () => {
  test('EN/FR toggle preserves hash and shell mode', async ({ page }) => {
    await page.goto('/en/#/projects');
    await page.keyboard.press('~');
    await expect(page.locator('#cli-drawer')).toBeVisible();

    await page.click('#lang-toggle');
    await page.waitForURL('**/fr/#/projects');
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
    await expect(page.locator('#cli-drawer')).toBeVisible();
  });

  test('~ opens shell, ls runs, Tab completes, solve 1 -> hint -> answer 45 succeeds', async ({ page }) => {
    await page.goto('/en/');
    await page.keyboard.press('~');
    const input = page.locator('#cli-input');
    await expect(input).toBeVisible();

    await input.fill('ls');
    await input.press('Enter');
    await expect(page.locator('.cli-log')).toContainText('about.md');

    await input.fill('comp');
    await input.press('Tab');
    await expect(input).toHaveValue('competitions');

    await input.fill('solve 1');
    await input.press('Enter');
    await expect(page.locator('.cli-log')).toContainText('Puzzle #1');

    await input.fill('hint');
    await input.press('Enter');
    await expect(page.locator('.cli-log')).toContainText('Hint 1/3');

    await input.fill('answer 45');
    await input.press('Enter');
    await expect(page.locator('.cli-log')).toContainText('Correct!');
  });

  test('GUI/CLI toggle and theme persist across reload', async ({ page }) => {
    await page.goto('/en/');
    await page.click('#mode-toggle');
    await expect(page.locator('#cli-drawer')).toBeVisible();
    await page.click('#mode-toggle');
    await expect(page.locator('#cli-drawer')).toBeHidden();

    await page.click('#theme-toggle');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'ink');
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'ink');
  });

  test('CV links return valid PDFs', async ({ request }) => {
    for (const lang of ['en', 'fr']) {
      const res = await request.get(`/Mohamed_Boukra_CV_${lang}.pdf`);
      expect(res.status()).toBe(200);
      const body = await res.body();
      expect(body.subarray(0, 4).toString()).toBe('%PDF');
    }
  });

  test('passes axe accessibility audit on /en/ and /fr/ with zero serious/critical violations', async ({ page }) => {
    for (const lang of ['en', 'fr']) {
      await page.goto(`/${lang}/`);
      const results = await new AxeBuilder({ page }).analyze();
      const serious = results.violations.filter(
        (v) => v.impact === 'serious' || v.impact === 'critical'
      );
      expect(serious, `Axe violations on /${lang}/`).toEqual([]);
    }
  });

  test('captures 390px and 1440px screenshots in paper and ink themes', async ({ page }) => {
    const outDir = path.resolve(process.cwd(), 'docs/screenshots');
    fs.mkdirSync(outDir, { recursive: true });

    for (const vp of [
      { name: 'mobile-390', width: 390, height: 844 },
      { name: 'desktop-1440', width: 1440, height: 900 },
    ]) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/en/');
      await page.waitForTimeout(200);
      await page.screenshot({ path: path.join(outDir, `${vp.name}-paper.png`) });

      await page.click('#theme-toggle');
      await page.waitForTimeout(100);
      await page.screenshot({ path: path.join(outDir, `${vp.name}-ink.png`) });

      // Reset to paper
      await page.click('#theme-toggle');
    }
  });
});
