import { test, expect, type Page } from '@playwright/test';

const screen = (page: Page) => page.locator('#xterm-mount .xterm-rows');
const run = async (page: Page, command: string) => {
  await page.keyboard.type(command);
  await page.keyboard.press('Enter');
};

test.describe('Terminal', () => {
  test('opens, runs, closes and reopens three times', async ({ page }) => {
    await page.goto('/en/');
    const drawer = page.locator('#terminal-drawer');
    for (let i = 0; i < 3; i++) {
      await page.click('#terminal-toggle');
      await expect(drawer).toBeVisible();
      await expect(screen(page)).toContainText('$');
      await run(page, 'ls');
      await expect(screen(page)).toContainText('projects/');
      await run(page, 'exit');
      await expect(drawer).toBeHidden();
    }
  });

  test('edits inside the line, recalls history and closes with Escape', async ({ page }) => {
    await page.goto('/en/');
    await page.click('#terminal-toggle');
    await expect(screen(page)).toContainText('$');
    await page.keyboard.type('eco hello');
    for (let i = 0; i < 7; i++) await page.keyboard.press('ArrowLeft');
    await page.keyboard.type('h');
    await page.keyboard.press('Enter');
    await expect(screen(page).locator('> div', { hasText: /^hello\s*$/ })).toHaveCount(1);
    await page.keyboard.press('ArrowUp');
    await page.keyboard.press('Enter');
    await expect(screen(page).locator('> div', { hasText: /^hello\s*$/ })).toHaveCount(2);
    await page.keyboard.press('Escape');
    await expect(page.locator('#terminal-drawer')).toBeHidden();
    await expect(page.locator('#terminal-toggle')).toBeFocused();
  });

  test('is in French on the French site and scrolls the page behind', async ({ page }) => {
    await page.goto('/fr/');
    await page.click('#terminal-toggle');
    await expect(screen(page)).toContainText('Bienvenue');
    await run(page, 'goto projects');
    await expect(screen(page)).toContainText('Page placée sur Projets');
    await expect.poll(() => page.evaluate(() => Math.round(document.getElementById('projects')!.getBoundingClientRect().top))).toBeLessThan(150);
  });

  test('phone: suggestions run without a keyboard, output fits, Close works', async ({ browser }) => {
    const context = await browser.newContext({ viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true });
    const page = await context.newPage();
    await page.goto('/en/');
    await page.tap('#terminal-toggle');
    await page.locator('#terminal-suggest button', { hasText: 'timeline' }).tap();
    await expect(screen(page)).toContainText('AMO coach');
    const fits = await page.evaluate(() => {
      const rows = document.querySelector('#xterm-mount .xterm-screen')!.getBoundingClientRect();
      const suggest = document.getElementById('terminal-suggest')!.getBoundingClientRect();
      return rows.right <= window.innerWidth && rows.bottom <= suggest.top + 1;
    });
    expect(fits).toBe(true);
    await page.tap('#terminal-close');
    await expect(page.locator('#terminal-drawer')).toBeHidden();
    expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe('');
    await context.close();
  });

  test('the game starts from the page, takes a flag, opens a piece and remembers it', async ({ page }) => {
    await page.goto('/en/');
    await page.locator('[data-terminal-run="ctf"]').click();
    await expect(screen(page)).toContainText('0 of 50 solved');
    await run(page, 'ctf 1');
    await run(page, 'cat note.txt');
    await expect(screen(page)).toContainText('Here is your first one');
    const flag = (await screen(page).innerText()).replace(/\u00a0/g, ' ').match(/first one: (mb\{\w+\})/)![1]!;
    await run(page, `flag ${flag}`);
    await expect(screen(page)).toContainText('Dossier, piece 1');
    await page.reload();
    await page.click('#terminal-toggle');
    await expect(screen(page)).toContainText('$');
    await run(page, 'clear');
    await run(page, 'ctf');
    await expect(screen(page)).toContainText('1 of 50 solved, 10 points');
    await run(page, 'ctf 22');
    const download = page.waitForEvent('download');
    await run(page, 'download board.png');
    expect((await download).suggestedFilename()).toBe('board.png');
  });
});
