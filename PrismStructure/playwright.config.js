const { defineConfig } = require('@playwright/test');

const API_BASE_URL = process.env.API_BASE_URL || 'https://api.practicesoftwaretesting.com';
const UI_BASE_URL = process.env.UI_BASE_URL || 'https://practicesoftwaretesting.com';

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: 1,
  timeout: 90_000,
  expect: {
    timeout: 15_000,
  },
  use: {
    testIdAttribute: 'data-test',
  },
  reporter: [
    ['list'],
    ['html', { outputFolder: 'execution-reports/html-report', open: 'never' }],
    ['json', { outputFile: 'execution-reports/test-results.json' }],
  ],
  projects: [
    {
      name: 'api',
      testMatch: /tests\/api\/.*\.spec\.js/,
      use: {
        baseURL: API_BASE_URL,
        extraHTTPHeaders: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
      },
    },
    {
      name: 'ui',
      testMatch: /tests\/ui\/.*\.spec\.js/,
      use: {
        baseURL: UI_BASE_URL,
        browserName: 'chromium',
        headless: true,
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
        trace: 'retain-on-failure',
      },
    },
  ],
});
