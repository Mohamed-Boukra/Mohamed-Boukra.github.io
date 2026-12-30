import { test, expect } from '@playwright/test';

test.describe('Navigation', () => {
  test('language switch keeps the hash', async ({ page }) => {
    await page.goto('/en/#projects');
    await page.click('[data-lang-switch]');
    await page.waitForURL('**/fr/#projects');
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
  });

  test('the theme survives a reload', async ({ page }) => {
    await page.goto('/en/');
    await page.click('#theme-toggle');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  });

  test('the nav marks the section being read, and nothing in Education', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/en/');
    const active = page.locator('.site-nav a[aria-current="true"]');
    for (const [id, label] of [['journey', 'Journey'], ['projects', 'Projects'], ['education', null], ['skills', 'Skills']] as const) {
      await page.evaluate((s) => document.getElementById(s)!.scrollIntoView({ behavior: 'instant' as ScrollBehavior }), id);
      if (label) await expect(active).toHaveText([label]);
      else await expect(active).toHaveCount(0);
    }
  });

  test('the timeline shows the selected item', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/fr/');
    await page.click('[data-score="igo-2023"]');
    await expect(page.locator('#score-detail')).toContainText('20 octobre 2023');
    await expect(page.locator('[data-score][aria-pressed="true"]')).toHaveCount(1);
  });

  test('the 404 page works like the others', async ({ page }) => {
    const res = await page.goto('/nope/');
    expect(res?.status()).toBe(404);
    await expect(page.locator('[data-cv-panel]:visible')).toHaveCount(0);
    const before = await page.locator('html').getAttribute('data-theme');
    await page.click('#theme-toggle');
    await expect(page.locator('html')).not.toHaveAttribute('data-theme', before!);
    await expect(page.locator('.site-nav a').first()).toHaveAttribute('href', '/en/#about');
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

  test('the field map opens work by dragging, by keyboard, and can be completed', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/en/');
    const map = page.locator('#fieldmap.is-live');
    await map.scrollIntoViewIfNeeded();
    const head = (await page.locator('.map-head-ring').boundingBox())!;
    const goal = (await page.locator('[data-place="bea-kyc"] .map-dot').boundingBox())!;
    await page.mouse.move(head.x + head.width / 2, head.y + head.height / 2);
    await page.mouse.down();
    await page.mouse.move(goal.x + goal.width / 2, goal.y + goal.height / 2, { steps: 6 });
    await page.mouse.up();
    await expect(page.locator('[data-map-panel="bea-kyc"]')).toBeVisible();
    for (const place of await page.locator('[data-place]').all()) {
      await place.press('Enter');
      await expect(place).toHaveClass(/is-current/);
    }
    await expect(page.locator('[data-map-done]')).toBeVisible();
    // Every link leads to something that exists
    const missing = await page.locator('[data-map-panel] a').evaluateAll((links) =>
      links.filter((a) => {
        const { openScore } = (a as HTMLElement).dataset;
        return !document.querySelector(a.getAttribute('href')!) || (openScore && !document.querySelector(`[data-score="${openScore}"]`));
      }).length
    );
    expect(missing).toBe(0);
  });

  test('gallery: stepping stays centred and a certificate zooms', async ({ page }) => {
    await page.goto('/en/explore/certificates/');
    for (let i = 0; i < 10; i++) await page.click('#corridor-step-next');
    expect(await page.locator('#corridor-viewport').evaluate((el) => el.scrollLeft)).toBe(0);
    await expect(page.locator('#tunnel-cap-text')).not.toBeEmpty();
    await page.locator('.tunnel-frame.is-center').press('Enter');
    const image = page.locator('#corridor-dialog-img');
    const width = () => image.evaluate((el) => el.clientWidth);
    const before = await width();
    await page.click('#corridor-zoom-btn');
    expect(await width()).toBeGreaterThan(before * 1.8);
  });

  test('the timeline lights what was running in the month under the mouse', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto('/en/');
    await page.locator('#score').scrollIntoViewIfNeeded();
    const grid = (await page.locator('.score-grid').boundingBox())!;
    await page.mouse.move(grid.x + (grid.width * 27.5) / 48, grid.y + 60);
    await expect(page.locator('#score-cursor')).toHaveText('April 2025');
    await expect(page.locator('[data-score="naoi-2025"]')).toHaveClass(/is-during/);
    await expect(page.locator('[data-score="igo-2023"]')).not.toHaveClass(/is-during/);
  });

  test('phone: tapping a word redraws the portrait, tapping again brings it back', async ({ browser }) => {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
    const page = await context.newPage();
    await page.goto('/en/');
    const word = page.locator('[data-lens-mode="info"]');
    const clip = () => page.locator('#portrait-fallback').evaluate((el) => el.style.clipPath);
    await word.tap();
    await expect.poll(clip).toContain('100%');
    await word.tap();
    await expect.poll(clip).toBe('');
    await context.close();
  });

  test('a certificate opens as an image', async ({ page }) => {
    await page.goto('/en/');
    await page.locator('#comp-igo-2023 [data-cert-src]').click();
    await expect.poll(() => page.locator('.cert-dialog-media').evaluate((el) => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(300);
  });
});
