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

  test('restores scroll position, project selection, and filter when returning from Explore (Back link and browser Back)', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/en/');
    await page.waitForTimeout(500);

    // Select a competition filter and a non-default project
    await page.click('[data-role-filter="trainer"]');
    await page.click('#proj-tab-notibac');

    // Scroll to #skills entrance and record scrollY
    await page.locator('.explore-skills-entrance').scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);
    const savedY = await page.evaluate(() => window.scrollY);
    expect(savedY).toBeGreaterThan(500);

    // 1. Enter Explore Skills and return via Back link
    await page.click('.explore-skills-entrance');
    await page.waitForURL('**/en/explore/skills/');
    await page.waitForTimeout(300);
    await page.click('[data-back-explore]');
    await page.waitForURL('**/en/**');
    await page.waitForTimeout(550);

    const afterBackLinkY = await page.evaluate(() => window.scrollY);
    expect(Math.abs(afterBackLinkY - savedY)).toBeLessThan(120);
    await expect(page.locator('#proj-tab-notibac')).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('[data-role-filter="trainer"]')).toHaveAttribute('aria-pressed', 'true');

    // 2. Enter Explore Certificates and return via browser Back button
    await page.locator('.explore-certs-entrance').hover();
    await page.click('.explore-certs-entrance');
    await page.waitForURL('**/en/explore/certificates/');
    await page.waitForTimeout(250);
    const savedCertY = await page.evaluate(() => Number(sessionStorage.getItem('exploreScrollY') ?? '0'));
    expect(savedCertY).toBeGreaterThan(500);
    await page.goBack();
    await page.waitForTimeout(550);

    const afterBrowserBackY = await page.evaluate(() => window.scrollY);
    expect(Math.abs(afterBrowserBackY - savedCertY)).toBeLessThan(80);
    await expect(page.locator('#proj-tab-notibac')).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('[data-role-filter="trainer"]')).toHaveAttribute('aria-pressed', 'true');
  });

  test('captures desktop and mobile screenshots across changed v7 sections', async ({ page }) => {
    test.setTimeout(90000);
    const outDir = path.resolve(process.cwd(), 'docs/screenshots');
    fs.mkdirSync(outDir, { recursive: true });

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/en/');
    await page.waitForTimeout(700);

    // Projects & Skills (light)
    await page.locator('#projects').scrollIntoViewIfNeeded();
    await page.waitForTimeout(350);
    await page.screenshot({ path: path.join(outDir, 'v7-desktop-projects-light.png'), animations: 'disabled' });

    await page.locator('#skills').scrollIntoViewIfNeeded();
    await page.waitForTimeout(350);
    await page.screenshot({ path: path.join(outDir, 'v7-desktop-skills-light.png'), animations: 'disabled' });

    // Dark theme Projects & Skills
    await page.click('#theme-toggle');
    await page.locator('#projects').scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);
    await page.screenshot({ path: path.join(outDir, 'v7-desktop-projects-dark.png'), animations: 'disabled' });
    await page.locator('#skills').scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);
    await page.screenshot({ path: path.join(outDir, 'v7-desktop-skills-dark.png'), animations: 'disabled' });
    await page.click('#theme-toggle');

    // Certificate tunnel at 1366x650, 1920x1080, 390x844
    for (const [label, w, h] of [
      ['1366', 1366, 650],
      ['1920', 1920, 1080],
      ['mobile', 390, 844],
    ] as const) {
      await page.setViewportSize({ width: w, height: h });
      await page.goto('/en/explore/certificates/');
      await page.waitForTimeout(450);
      await page.screenshot({ path: path.join(outDir, `v7-certs-tunnel-${label}.png`), animations: 'disabled' });
    }

    // Explore Skills Space Game (desktop + mobile)
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/en/explore/skills/');
    await page.waitForTimeout(450);
    await page.click('#space-start-btn');
    await page.waitForTimeout(450);
    await page.screenshot({ path: path.join(outDir, 'v7-explore-skills-space-desktop.png'), animations: 'disabled' });

    // Mobile 360px overflow check + 390px screenshots
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto('/en/');
    await page.waitForTimeout(450);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    expect(overflow, 'Horizontal overflow at 360px').toBe(false);

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/en/');
    await page.locator('#projects').scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(outDir, 'v7-mobile-projects.png'), animations: 'disabled' });
    await page.locator('#skills').scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(outDir, 'v7-mobile-skills.png'), animations: 'disabled' });

    await page.goto('/en/explore/skills/');
    await page.waitForTimeout(450);
    await page.screenshot({ path: path.join(outDir, 'v7-mobile-space-game.png'), animations: 'disabled' });
  });
});
