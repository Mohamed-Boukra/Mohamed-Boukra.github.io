import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  timeout: 20000,
  fullyParallel: true,
  // Four Chromium instances loading from localhost at once hang on the Windows dev machine; three sometimes do
  workers: 2,
  forbidOnly: Boolean(process.env.CI),
  use: { baseURL: 'http://127.0.0.1:4321' },
  webServer: {
    command: 'npx astro preview --host 127.0.0.1 --port 4321',
    port: 4321,
    reuseExistingServer: !process.env.CI,
    timeout: 30000,
  },
});
