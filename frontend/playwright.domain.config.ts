import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './tests/domain-e2e',
  workers: 1,
  timeout: 30000,
  outputDir: './test-results/uat-round-01/domain-tests',
  use: { headless: true },
  webServer: {
    command:
      'pnpm exec vite build --outDir test-results/uat-round-01/domain-dist && pnpm exec vite preview --outDir test-results/uat-round-01/domain-dist --host 127.0.0.1 --port 5176 --strictPort',
    url: 'http://127.0.0.1:5176',
    reuseExistingServer: false,
    timeout: 120000,
    env: { VITE_USER_DOMAIN_ROUTING: 'enabled' },
  },
});
