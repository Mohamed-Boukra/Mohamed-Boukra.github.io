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
    for (const route of ['/en/', '/fr/', '/en/explore/certificates/']) {
      await page.goto(route);
      await page.waitForTimeout(850);
      const results = await new AxeBuilder({ page }).analyze();
      const serious = results.violations.filter(
        (v) => v.impact === 'serious' || v.impact === 'critical'
      );
      expect(serious, `Axe violations on ${route}`).toEqual([]);
    }
  });

  test('restores scroll position and filter when returning from Explore Certificates (Back link and browser Back)', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/en/');
    await page.waitForTimeout(500);

    // Select a competition filter
    await page.click('[data-role-filter="trainer"]');
    await page.locator('.explore-certs-entrance').hover();
    await page.click('.explore-certs-entrance');
    await page.waitForURL('**/en/explore/certificates/');
    await page.waitForTimeout(250);
    const savedY = await page.evaluate(() => Number(sessionStorage.getItem('exploreScrollY') ?? '0'));
    expect(savedY).toBeGreaterThan(500);

    // 1. Return via Back link
    await page.click('[data-back-explore]');
    await page.waitForURL((u) => u.pathname === '/en/');
    await page.waitForTimeout(450);

    const afterBackLinkY = await page.evaluate(() => window.scrollY);
    expect(Math.abs(afterBackLinkY - savedY)).toBeLessThan(80);
    await expect(page.locator('[data-role-filter="trainer"]')).toHaveAttribute('aria-pressed', 'true');

    // 2. Re-enter and return via browser Back button
    await page.locator('.explore-certs-entrance').hover();
    await page.click('.explore-certs-entrance');
    await page.waitForURL('**/en/explore/certificates/');
    await page.waitForTimeout(250);
    const savedCertY = await page.evaluate(() => Number(sessionStorage.getItem('exploreScrollY') ?? '0'));
    await page.goBack();
    await page.waitForURL((u) => u.pathname === '/en/');
    await page.waitForTimeout(550);

    const afterBrowserBackY = await page.evaluate(() => window.scrollY);
    expect(Math.abs(afterBrowserBackY - savedCertY)).toBeLessThan(80);
    await expect(page.locator('[data-role-filter="trainer"]')).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('.mb-page-wipe')).toHaveCount(0);

    // 3. Re-enter and return via history.back() (simulating Alt+Left / phone back)
    await page.locator('.explore-certs-entrance').hover();
    await page.click('.explore-certs-entrance');
    await page.waitForURL('**/en/explore/certificates/');
    await page.waitForTimeout(250);
    const savedCert3Y = await page.evaluate(() => Number(sessionStorage.getItem('exploreScrollY') ?? '0'));
    await page.evaluate(() => window.history.back());
    await page.waitForURL((u) => u.pathname === '/en/');
    await page.waitForTimeout(550);

    const afterAltLeftY = await page.evaluate(() => window.scrollY);
    expect(Math.abs(afterAltLeftY - savedCert3Y)).toBeLessThan(80);
    await expect(page.locator('.mb-page-wipe')).toHaveCount(0);
  });

  test('phone header CV bottom sheet and mobile menu open inside viewport from mid-page at 360x800 and 390x844', async ({ page }) => {
    for (const [w, h] of [
      [360, 800],
      [390, 844],
    ] as const) {
      await page.setViewportSize({ width: w, height: h });
      await page.goto('/en/');
      await page.waitForTimeout(450);

      // Scroll to middle of the page instantaneously
      await page.evaluate(() => {
        const el = document.getElementById('projects');
        if (el) window.scrollTo({ top: el.offsetTop, behavior: 'instant' as ScrollBehavior });
      });
      await page.waitForTimeout(100);
      const midY = await page.evaluate(() => window.scrollY);
      expect(midY).toBeGreaterThan(800);

      // 1. Open header CV button -> bottom sheet fixed to viewport as direct child of body
      await page.locator('.header-cv-wrap [data-cv-trigger]').evaluate((el: HTMLElement) => el.click());
      const cvPanel = page.locator('[data-cv-panel]:not([hidden])');
      await expect(cvPanel).toBeVisible();
      await page.waitForTimeout(280);
      const cvCheck = await page.evaluate(() => {
        const openPanel = Array.from(document.querySelectorAll<HTMLElement>('[data-cv-panel]')).find((p) => !p.hidden);
        const r = openPanel?.getBoundingClientRect();
        return {
          inBody: openPanel?.parentElement === document.body,
          top: r?.top ?? -1,
          bottom: r?.bottom ?? 9999,
          scrollLocked: document.documentElement.style.overflow === 'hidden',
          scrollY: window.scrollY,
        };
      });
      expect(cvCheck.inBody).toBe(true);
      expect(cvCheck.top).toBeGreaterThanOrEqual(0);
      expect(cvCheck.bottom).toBeLessThanOrEqual(h + 1);
      expect(cvCheck.scrollLocked).toBe(true);
      expect(Math.abs(cvCheck.scrollY - midY)).toBeLessThan(10);

      // Close on Escape
      await page.keyboard.press('Escape');
      await expect(page.locator('[data-cv-panel]:not([hidden])')).toHaveCount(0);

      // 2. Open header mobile menu -> fixed under header as direct child of body
      await page.locator('#nav-toggle').evaluate((el: HTMLElement) => el.click());
      const mobileNav = page.locator('#mobile-nav');
      await expect(mobileNav).toBeVisible();
      const navCheck = await page.evaluate(() => {
        const nav = document.getElementById('mobile-nav')!;
        const r = nav.getBoundingClientRect();
        return {
          inBody: nav.parentElement === document.body,
          top: r.top,
          bottom: r.bottom,
          scrollLocked: document.documentElement.style.overflow === 'hidden',
          scrollY: window.scrollY,
        };
      });
      expect(navCheck.inBody).toBe(true);
      expect(navCheck.top).toBeGreaterThanOrEqual(40);
      expect(navCheck.bottom).toBeLessThanOrEqual(h + 1);
      expect(navCheck.scrollLocked).toBe(true);
      expect(Math.abs(navCheck.scrollY - midY)).toBeLessThan(10);

      // Close on Escape
      await page.keyboard.press('Escape');
      await expect(mobileNav).toBeHidden();
    }
  });

  test('phone viewports (360x800, 390x844, 430x932, landscape) & captures v8 desktop/phone screenshots', async ({ page }) => {
    test.setTimeout(90000);
    const outDir = path.resolve(process.cwd(), 'docs/screenshots');
    fs.mkdirSync(outDir, { recursive: true });

    // Desktop parity screenshots (1366x768 & 1920x1080) + Projects & Skills
    for (const [w, h] of [
      [1366, 768],
      [1920, 1080],
    ] as const) {
      await page.setViewportSize({ width: w, height: h });
      await page.goto('/en/');
      await page.waitForTimeout(600);
      await page.screenshot({ path: path.join(outDir, `v8-after-${w}-hero.png`), animations: 'disabled' });
      await page.locator('#projects').scrollIntoViewIfNeeded();
      await page.waitForTimeout(250);
      await page.screenshot({ path: path.join(outDir, `v8-after-${w}-projects.png`), animations: 'disabled' });
      await page.locator('#skills').scrollIntoViewIfNeeded();
      await page.waitForTimeout(250);
      await page.screenshot({ path: path.join(outDir, `v8-after-${w}-skills.png`), animations: 'disabled' });
      await page.locator('#contact').scrollIntoViewIfNeeded();
      await page.waitForTimeout(250);
      await page.screenshot({ path: path.join(outDir, `v8-after-${w}-contact.png`), animations: 'disabled' });
    }

    // Phone overflow & >=16px body text checks across 360x800, 390x844, 430x932, and landscape 844x390
    for (const [w, h] of [
      [360, 800],
      [390, 844],
      [430, 932],
      [844, 390],
    ] as const) {
      for (const route of ['/en/', '/fr/']) {
        await page.setViewportSize({ width: w, height: h });
        await page.goto(route);
        await page.waitForTimeout(350);
        const check = await page.evaluate(() => ({
          overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
          bodyFontPx: parseFloat(getComputedStyle(document.body).fontSize),
        }));
        expect(check.overflow, `Overflow at ${w}x${h} on ${route}`).toBe(false);
        expect(check.bodyFontPx, `Body font <16px at ${w}x${h} on ${route}`).toBeGreaterThanOrEqual(16);
      }
    }

    // Every section at 390x844 (light) + hero/projects/skills dark + certificate tunnel
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/en/');
    await page.waitForTimeout(550);
    await page.screenshot({ path: path.join(outDir, 'v8-phone-hero-light.png'), animations: 'disabled' });
    for (const sec of ['about', 'journey', 'competitions', 'projects', 'education', 'skills', 'contact']) {
      await page.locator(`#${sec}`).scrollIntoViewIfNeeded();
      await page.waitForTimeout(280);
      await page.screenshot({ path: path.join(outDir, `v8-phone-${sec}.png`), animations: 'disabled' });
    }

    await page.click('#theme-toggle');
    await page.locator('#skills').scrollIntoViewIfNeeded();
    await page.waitForTimeout(220);
    await page.screenshot({ path: path.join(outDir, 'v8-phone-skills-dark.png'), animations: 'disabled' });
    await page.click('#theme-toggle');

    // v10 Certificate gallery screenshots (360x800, 390x844, 844x390, 1366x650, 1920x1080)
    for (const [label, w, h] of [
      ['360x800', 360, 800],
      ['390x844', 390, 844],
      ['844x390', 844, 390],
      ['1366x650', 1366, 650],
      ['1920x1080', 1920, 1080],
    ] as const) {
      await page.setViewportSize({ width: w, height: h });
      await page.goto('/en/explore/certificates/');
      await page.waitForTimeout(450);
      await page.screenshot({ path: path.join(outDir, `v10-gallery-${label}-light.png`), animations: 'disabled' });
    }

    // v10 CV sheet control (closed & open, desktop 1366 & phone 390, light & dark) + real PDF download verification
    for (const [label, w, h] of [
      ['1366', 1366, 768],
      ['390', 390, 844],
    ] as const) {
      await page.setViewportSize({ width: w, height: h });
      await page.goto('/en/');
      await page.waitForTimeout(450);
      await page.screenshot({ path: path.join(outDir, `v10-cv-closed-${label}-light.png`), animations: 'disabled' });
      await page.click('.cv-variant-hero [data-cv-trigger]');
      await expect(page.locator('[data-cv-panel]:not([hidden])')).toBeVisible();
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(250);
      await page.screenshot({ path: path.join(outDir, `v10-cv-open-${label}-light.png`), animations: 'disabled' });

      await page.keyboard.press('Escape');
      await page.click('#theme-toggle');
      await page.click('.cv-variant-hero [data-cv-trigger]');
      await expect(page.locator('[data-cv-panel]:not([hidden])')).toBeVisible();
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(220);
      await page.screenshot({ path: path.join(outDir, `v10-cv-open-${label}-dark.png`), animations: 'disabled' });
      await page.keyboard.press('Escape');
      await page.click('#theme-toggle');
    }

    // Verify both English & Français CV PDFs trigger real downloads
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto('/en/');
    await page.click('.cv-variant-hero [data-cv-trigger]');
    const [dlEn] = await Promise.all([
      page.waitForEvent('download'),
      page.click('.cv-variant-hero [data-cv-download="en"]'),
    ]);
    expect(dlEn.suggestedFilename()).toBe('Mohamed_Boukra_CV_en.pdf');

    const [dlFr] = await Promise.all([
      page.waitForEvent('download'),
      page.click('.cv-variant-hero [data-cv-download="fr"]'),
    ]);
    expect(dlFr.suggestedFilename()).toBe('Mohamed_Boukra_CV_fr.pdf');
  });
});
