import { test, expect } from '@playwright/test';
import { server } from './admin-web-fixture';

test('UAT2 user deletion: role, active rental, confirmation, duplicate guard and refresh', async ({
  page,
}) => {
  await server(page);
  let deleted = false,
    writes = 0,
    ordinary = false,
    active = false;
  await page.route('**/api/v1/admin/auth/session', (r) =>
    r.fulfill({
      json: {
        sessionId: '1',
        channel: 'WEB',
        adminNumber: ordinary ? '001' : '000',
        name: '테스트 관리자',
        mustChangePassword: false,
        expiresAt: '2030-01-01T00:00:00Z',
      },
    }),
  );
  await page.route('**/api/v1/admin/users?**', (r) =>
    r.fulfill({
      json: {
        users: deleted
          ? []
          : [{ userId: '2', name: '삭제 시험', occupation: '학생', role: 'USER' }],
        page: 0,
        size: 100,
        totalElements: deleted ? 0 : 1,
        totalPages: deleted ? 0 : 1,
      },
    }),
  );
  await page.route('**/api/v1/admin/rentals?**', (r) =>
    active
      ? r.fallback()
      : r.fulfill({ json: { rentals: [], page: 0, size: 100, totalElements: 0, totalPages: 0 } }),
  );
  await page.route('**/api/v1/admin/users/2', async (r) => {
    writes++;
    await new Promise((resolve) => setTimeout(resolve, 300));
    deleted = true;
    await r.fulfill({ status: 204 });
  });
  ordinary = true;
  await page.goto('/admin/users?selected=2');
  await expect(page.locator('.aw-detail')).toBeVisible();
  await expect(page.getByRole('button', { name: '사용자 삭제', exact: true })).toHaveCount(0);
  ordinary = false;
  active = true;
  await page.reload();
  await expect(page.getByRole('button', { name: '사용자 삭제', exact: true })).toBeDisabled();
  active = false;
  await page.reload();
  await page.getByRole('button', { name: '사용자 삭제', exact: true }).click();
  await page.getByRole('button', { name: '취소', exact: true }).click();
  expect(writes).toBe(0);
  await page.getByRole('button', { name: '사용자 삭제', exact: true }).click();
  await expect(page.getByRole('dialog')).toContainText('대여·반납 이력은 보존');
  await page.screenshot({ path: 'test-results/uat-round-02/after/user-delete.png' });
  await page.getByRole('button', { name: '삭제 확인', exact: true }).click();
  await expect(page.getByRole('button', { name: '삭제 중…' })).toBeDisabled();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.locator('.aw-empty')).toBeVisible();
  expect(writes).toBe(1);
});

test('UAT2 image aspect ratios stay contained and centered on PC and mobile', async ({ page }) => {
  await server(page);
  const id = '11111111-1111-4111-8111-111111111111';
  let w = 200,
    h = 100;
  await page.route('**/api/v1/items/101', (r) =>
    r.fulfill({
      json: {
        itemId: '101',
        itemName: '중앙 이미지 시험',
        itemTypeId: '1',
        itemTypeName: '공용 물품',
        status: 'AVAILABLE',
        imageUrl: '/api/v1/catalog/images/' + id,
      },
    }),
  );
  await page.route('**/api/v1/catalog/images/' + id, (r) =>
    r.fulfill({
      contentType: 'image/svg+xml',
      body: `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="none"/><circle cx="${w / 2}" cy="${h / 2}" r="30" fill="#44754a"/></svg>`,
    }),
  );
  for (const width of [1440, 390])
    for (const size of [
      [240, 90],
      [90, 240],
      [180, 180],
    ]) {
      [w, h] = size;
      await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
      await page.goto('/admin/items?selected=101');
      const img = page.locator('.aw-item-art img');
      await expect(img).toHaveAttribute('src', new RegExp(id));
      await expect.poll(() => img.evaluate((e: HTMLImageElement) => e.naturalWidth)).toBe(w);
      const geometry = await page.locator('.aw-item-art').evaluate((e) => {
        const a = e.getBoundingClientRect(),
          b = e.closest('.aw-image-area')!.getBoundingClientRect();
        return {
          offset: Math.abs(a.x + a.width / 2 - b.x - b.width / 2),
          fit: getComputedStyle(e.querySelector('img')!).objectFit,
        };
      });
      expect(geometry.offset).toBeLessThan(1);
      expect(geometry.fit).toBe('contain');
      await page.screenshot({
        path: `test-results/uat-round-02/after/image-${width}-${w}x${h}.png`,
        fullPage: true,
      });
    }
});

test('UAT2 dashboard semantic ring, counts, zero state and empty centering', async ({ page }) => {
  await server(page);
  await page.goto('/admin');
  await expect(page.locator('.eco-stock-ring strong')).toHaveText('4개');
  await expect(page.locator('.eco-quick-links')).toHaveCount(0);
  const gradient = await page
    .locator('.eco-stock-ring')
    .evaluate((e) => getComputedStyle(e).backgroundImage);
  const colors = await page
    .locator('.eco-stock-list .aw-badge')
    .evaluateAll((es) => es.map((e) => getComputedStyle(e).color));
  expect(colors).toHaveLength(5);
  for (const color of colors) expect(gradient).toContain(color);
  for (const resource of ['items', 'users', 'rentals'])
    await page.route(`**/api/v1/admin/${resource}?**`, (r) =>
      r.fulfill({ json: { [resource]: [], page: 0, size: 100, totalElements: 0, totalPages: 0 } }),
    );
  await page.route('**/api/v1/items?**', (r) =>
    r.fulfill({ json: { items: [], page: 0, size: 100, totalElements: 0, totalPages: 0 } }),
  );
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
    await page.goto('/admin');
    await expect(page.locator('.eco-stock-ring strong')).toHaveText('0개');
    await expect(page.locator('.eco-stock-ring')).toBeVisible();
    for (const path of ['items', 'rentals', 'history', 'users']) {
      await page.goto('/admin/' + path);
      await expect(page.locator('.aw-empty')).toBeVisible();
      const center = await page.locator('.aw-empty').evaluate((e) => {
        const a = e.getBoundingClientRect(),
          b = e.querySelector('h2')!.getBoundingClientRect();
        return Math.abs(a.x + a.width / 2 - b.x - b.width / 2);
      });
      expect(center).toBeLessThan(1);
      await page.screenshot({ path: `test-results/uat-round-02/after/empty-${path}-${width}.png` });
    }
  }
});
