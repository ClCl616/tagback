import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './tests/live-e2e',
  testMatch: 'stabilization.spec.ts',
  workers: 1,
  timeout: 60000,
  outputDir: './test-results/stabilization/live',
  use: {
    baseURL: 'https://localhost:5186',
    ignoreHTTPSErrors: true,
    headless: true,
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: 'node node_modules/vite/bin/vite.js --host localhost --port 5186 --strictPort',
    url: 'https://localhost:5186',
    ignoreHTTPSErrors: true,
    reuseExistingServer: false,
    env: { TAGBACK_API_TARGET: 'http://127.0.0.1:18086' },
  },
});
