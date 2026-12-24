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

test.describe('Portfolio v3 E2E, Terminal, Explore, and Accessibility', () => {
  test('EN/FR toggle preserves hash', async ({ page }) => {
    await page.goto('/en/#projects');
    await page.click('[data-lang-switch]');
    await page.waitForURL('**/fr/#projects');
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
  });

  test('terminal: open, exit, reopen, ls — three times', async ({ page }) => {
    await page.goto('/en/');
    const drawer = page.locator('#terminal-drawer');

    for (let i = 0; i < 3; i++) {
      await page.click('#terminal-toggle');
      await expect(drawer).toBeVisible();
      await page.waitForTimeout(i === 0 ? 550 : 120);

      await page.keyboard.type('ls');
      await page.keyboard.press('Enter');
      await expect(page.locator('#xterm-mount')).toContainText('projects/');

      await page.keyboard.type('exit');
      await page.keyboard.press('Enter');
      await expect(drawer).toBeHidden();
    }
  });

  test('theme persists across reload', async ({ page }) => {
    await page.goto('/en/');
    await page.click('#theme-toggle');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  });

  test('CV links return valid PDFs', async ({ request }) => {
    for (const lang of ['en', 'fr']) {
      const res = await request.get(`/Mohamed_Boukra_CV_${lang}.pdf`);
      expect(res.status()).toBe(200);
      const body = await res.body();
      expect(body.subarray(0, 4).toString()).toBe('%PDF');
    }
  });

  test('passes axe accessibility audit on main and explore pages', async ({ page }) => {
    for (const route of ['/en/', '/fr/', '/en/explore/certificates/', '/en/explore/skills/']) {
      await page.goto(route);
      await page.waitForTimeout(500);
      const results = await new AxeBuilder({ page }).analyze();
      const serious = results.violations.filter(
        (v) => v.impact === 'serious' || v.impact === 'critical'
      );
      expect(serious, `Axe violations on ${route}`).toEqual([]);
    }
  });

  test('captures desktop and mobile screenshots across sections and explore pages', async ({ page }) => {
    test.setTimeout(90000);
    const outDir = path.resolve(process.cwd(), 'docs/screenshots');
    fs.mkdirSync(outDir, { recursive: true });

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/en/');
    await page.waitForTimeout(900);
    await page.screenshot({ path: path.join(outDir, 'v5-desktop-hero-light.png'), animations: 'disabled' });

    for (const sec of ['about', 'journey', 'competitions', 'projects', 'education', 'skills', 'contact']) {
      await page.locator(`#${sec}`).scrollIntoViewIfNeeded();
      await page.waitForTimeout(350);
      await page.screenshot({ path: path.join(outDir, `v5-desktop-${sec}.png`), animations: 'disabled' });
    }

    await page.click('#theme-toggle');
    await page.locator('#hero').scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);
    await page.screenshot({ path: path.join(outDir, 'v5-desktop-hero-dark.png'), animations: 'disabled' });
    await page.click('#theme-toggle');

    // Certificate corridor at 1366x650, 1920x1080, 390x844
    for (const [label, w, h] of [
      ['1366', 1366, 650],
      ['1920', 1920, 1080],
      ['mobile', 390, 844],
    ] as const) {
      await page.setViewportSize({ width: w, height: h });
      await page.goto('/en/explore/certificates/');
      await page.waitForTimeout(550);
      await page.screenshot({ path: path.join(outDir, `v5-explore-certs-${label}.png`), animations: 'disabled' });
    }

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/en/explore/skills/');
    await page.waitForTimeout(800);
    await page.screenshot({ path: path.join(outDir, 'v5-explore-skills-light.png'), animations: 'disabled' });

    // Mobile 360px no horizontal scroll check + 390px light/dark screenshots
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto('/en/');
    await page.waitForTimeout(500);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    expect(overflow, 'Horizontal overflow at 360px').toBe(false);

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/en/');
    await page.waitForTimeout(700);
    await page.screenshot({ path: path.join(outDir, 'v5-mobile-hero-light.png'), animations: 'disabled' });
    await page.click('#theme-toggle');
    await page.waitForTimeout(200);
    await page.screenshot({ path: path.join(outDir, 'v5-mobile-hero-dark.png'), animations: 'disabled' });
  });
});
