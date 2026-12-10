import { test, expect } from '@playwright/test';
import { server } from './admin-web-fixture';
import fs from 'node:fs';

test('S01 isolated request-volume benchmark', async ({ page }) => {
  test.skip(!process.env.TAGBACK_PERF_PHASE, 'Explicit local benchmark only');
  test.setTimeout(180000);
  const results = [];
  for (const count of [100, 1000, 5000]) {
    await page.unrouteAll({ behavior: 'wait' });
    await server(page);
    const calls: Record<string, number> = {};
    await page.route(/\/api\/v1\/(items|admin\/(items|users|rentals))\?/, async (route) => {
      const url = new URL(route.request().url()),
        key = url.pathname.endsWith('users')
          ? 'users'
          : url.pathname.endsWith('rentals')
            ? 'rentals'
            : 'items';
      calls[url.pathname] = (calls[url.pathname] || 0) + 1;
      const pageNumber = Number(url.searchParams.get('page') || 0);
      const rows = Array.from({ length: Math.min(100, count - pageNumber * 100) }, (_, i) => {
        const id = String(pageNumber * 100 + i + 1);
        return key === 'items'
          ? {
              itemId: id,
              itemTypeId: '1',
              itemName: '측정 물품 ' + id,
              itemTypeName: '공용 물품',
              status: 'AVAILABLE',
            }
          : key === 'users'
            ? { userId: id, name: '시험 이용자 ' + id, occupation: '학생', role: 'USER' }
            : {
                rentalId: id,
                userId: id,
                itemId: id,
                userName: '시험 이용자',
                itemName: '측정 물품',
                rentalStatus: 'RETURNED',
                rentedAt: '2026-12-01T00:00:00Z',
                dueAt: '2026-12-02T00:00:00Z',
                returnedAt: '2026-12-02T00:00:00Z',
                overdue: false,
                returnCondition: 'NORMAL',
              };
      });
      await route.fulfill({
        json: {
          [key]: rows,
          page: pageNumber,
          size: 100,
          totalElements: count,
          totalPages: Math.ceil(count / 100),
        },
      });
    });
    const start = Date.now();
    await page.goto('/admin/items');
    await expect(page.locator('.aw-list tbody tr')).toHaveCount(20);
    const renderedMs = Date.now() - start;
    const initial = { ...calls };
    await page.waitForTimeout(16000);
    results.push({
      count,
      renderedMs,
      initial,
      after16Seconds: { ...calls },
      note: 'local Chromium + in-memory HTTP fixture; not network/server latency',
    });
  }
  fs.mkdirSync('test-results/stabilization', { recursive: true });
  fs.writeFileSync(
    `test-results/stabilization/performance-${process.env.TAGBACK_PERF_PHASE}.json`,
    JSON.stringify(results, null, 2),
  );
});
