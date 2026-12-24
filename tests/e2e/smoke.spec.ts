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

  test('captures desktop and mobile screenshots across project chapters and metro map', async ({ page }) => {
    test.setTimeout(90000);
    const outDir = path.resolve(process.cwd(), 'docs/screenshots');
    fs.mkdirSync(outDir, { recursive: true });

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/en/');
    await page.waitForTimeout(800);

    // Screenshot each project chapter (pinned scrolling must never trap)
    for (const pid of ['bea-kyc', 'exam-scheduler', 'notibac', 'afrah', 'jibli-m3ak']) {
      await page.locator(`#project-${pid}`).scrollIntoViewIfNeeded();
      await page.waitForTimeout(350);
      await page.screenshot({ path: path.join(outDir, `v6-desktop-project-${pid}.png`), animations: 'disabled' });
    }

    // Verify we can scroll past all pinned chapters to contact
    await page.locator('#contact').scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    await expect(page.locator('#contact')).toBeInViewport();

    // Dark mode project chapter
    await page.click('#theme-toggle');
    await page.locator('#project-bea-kyc').scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(outDir, 'v6-desktop-project-bea-kyc-dark.png'), animations: 'disabled' });
    await page.click('#theme-toggle');

    // Metro map light + dark + route planner check
    await page.goto('/en/explore/skills/');
    await page.waitForTimeout(1100);
    await page.screenshot({ path: path.join(outDir, 'v6-explore-skills-light.png'), animations: 'disabled' });
    await page.click('#metro-route-go');
    await expect(page.locator('#skills-detail')).toContainText(/Route found|No connecting route/);
    await page.click('#theme-toggle');
    await page.waitForTimeout(250);
    await page.screenshot({ path: path.join(outDir, 'v6-explore-skills-dark.png'), animations: 'disabled' });

    // Mobile 360px overflow check + 390px project chapter & metro map
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto('/en/');
    await page.waitForTimeout(450);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    expect(overflow, 'Horizontal overflow at 360px').toBe(false);

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/en/');
    await page.locator('#project-bea-kyc').scrollIntoViewIfNeeded();
    await page.waitForTimeout(350);
    await page.screenshot({ path: path.join(outDir, 'v6-mobile-project-bea-kyc.png'), animations: 'disabled' });

    await page.goto('/en/explore/skills/');
    await page.waitForTimeout(900);
    await page.screenshot({ path: path.join(outDir, 'v6-mobile-explore-skills.png'), animations: 'disabled' });
  });
});
