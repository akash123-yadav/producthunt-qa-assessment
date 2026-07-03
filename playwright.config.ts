import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  timeout: 30000,

  use: {
    baseURL: 'https://www.producthunt.com',
    browserName: 'chromium',
    channel: 'chrome',
    headless: false, // Development only
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },

  reporter: [['html'], ['list']],
});