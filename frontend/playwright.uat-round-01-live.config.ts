import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './tests/live-e2e',
  testMatch: 'uat-round-01.spec.ts',
  workers: 1,
  timeout: 60000,
  outputDir: './test-results/uat-round-01/live',
  use: {
    baseURL: 'https://localhost:5187',
    ignoreHTTPSErrors: true,
    headless: true,
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: 'node node_modules/vite/bin/vite.js --host localhost --port 5187 --strictPort',
    url: 'https://localhost:5187',
    ignoreHTTPSErrors: true,
    reuseExistingServer: false,
    env: { TAGBACK_API_TARGET: 'http://127.0.0.1:18087' },
  },
});
