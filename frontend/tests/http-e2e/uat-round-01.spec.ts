import { test, expect } from '@playwright/test';
import { fixture } from './user-web-fixture';
const url = 'https://m.tagback.chiro1.cloud';
test('UAT PC guide: real QR, focus, Escape, once per visit and seven-day expiry', async ({
  page,
  browser,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await fixture(page, true);
  await page.goto('/mobile/items');
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await expect(dialog.getByText('모바일에서 TagBack 홈페이지에 접속해 주세요.')).toBeVisible();
  await expect(dialog.getByRole('img')).toBeVisible();
  expect(await page.evaluate(() => document.body.style.overflow)).toBe('hidden');
  for (let i = 0; i < 8; i++) {
    await page.keyboard.press('Tab');
    expect(await dialog.evaluate((n) => n.contains(document.activeElement))).toBe(true);
  }
  await page.screenshot({ path: 'test-results/uat-round-01/after/UP-guide.png' });
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(page.getByRole('button', { name: '모바일 이용 안내', exact: true })).toBeFocused();
  expect(await page.evaluate(() => document.body.style.overflow)).not.toBe('hidden');
  await page.reload();
  await expect(dialog).toHaveCount(0);
  await page.getByRole('button', { name: '모바일 이용 안내', exact: true }).click();
  const before = Date.now();
  await page.getByLabel('일주일간 보지 않기').check();
  await page.getByRole('button', { name: '확인', exact: true }).click();
  const until = Number(
    await page.evaluate(() => localStorage.getItem('tagback.mobileGuide.until')),
  );
  expect(until - before).toBeGreaterThanOrEqual(7 * 86400000);
  expect(until - before).toBeLessThan(7 * 86400000 + 5000);
  // A new browser visit (no sessionStorage) still honors the persisted expiry.
  const state = await page.context().storageState();
  const next = await browser.newContext({
    storageState: state,
    viewport: { width: 1440, height: 900 },
  });
  const p = await next.newPage();
  await fixture(p, true);
  await p.goto('/mobile/items');
  await expect(p.getByRole('dialog')).toHaveCount(0);
  await p.evaluate(() => localStorage.setItem('tagback.mobileGuide.until', String(Date.now() - 1)));
  await p.reload();
  await expect(p.getByRole('dialog')).toBeVisible();
  await next.close();
});
test.describe('UAT mobile navigation and cards', () => {
  test.use({
    isMobile: true,
    hasTouch: true,
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) Mobile/15E148',
    viewport: { width: 390, height: 844 },
  });
  test('four destinations, account access, summary geometry and rotation', async ({ page }) => {
    await fixture(page);
    await page.goto('/mobile/rentals');
    const nav = page.getByRole('navigation', { name: '모바일 메뉴' });
    await expect(nav.getByRole('link')).toHaveText([
      '물품 조회',
      '내 대여',
      '이용 이력',
      '이용 코드',
    ]);
    await expect(page.getByRole('link', { name: '이용 이력 보기', exact: true })).toHaveCount(0);
    for (const width of [320, 390, 430, 844]) {
      await page.setViewportSize({ width, height: width === 844 ? 390 : 844 });
      const boxes = await page.locator('.uw-rental-summary > div').evaluateAll((nodes) =>
        nodes.map((n) => {
          const r = n.getBoundingClientRect(),
            label = n.querySelector('span')!,
            count = n.querySelector('strong')!;
          const a = label.getBoundingClientRect(),
            b = count.getBoundingClientRect();
          return {
            w: r.width,
            h: r.height,
            center: r.x + r.width / 2,
            labelCenter: a.x + a.width / 2,
            countCenter: b.x + b.width / 2,
            gap: getComputedStyle(label).gap,
            countTop: b.top,
            labelBottom: a.bottom,
          };
        }),
      );
      expect(boxes).toHaveLength(2);
      expect(Math.abs(boxes[0].w - boxes[1].w)).toBeLessThan(1);
      expect(boxes[0].h).toBe(boxes[1].h);
      for (const b of boxes) {
        expect(b.h).toBeGreaterThanOrEqual(76);
        expect(b.h).toBeLessThanOrEqual(88);
        expect(Math.abs(b.center - b.labelCenter)).toBeLessThan(1);
        expect(Math.abs(b.center - b.countCenter)).toBeLessThan(1);
        expect(b.gap).toBe('8px');
        expect(b.countTop).toBeGreaterThan(b.labelBottom);
      }
      const clearances = await page
        .locator('.uw-rental-row')
        .evaluateAll((nodes) =>
          nodes.map(
            (n) =>
              n.querySelector('.uw-record-name')!.getBoundingClientRect().left -
              n.querySelector('.uw-rental-art')!.getBoundingClientRect().right,
          ),
        );
      expect(clearances.every((gap) => gap >= 11)).toBe(true);
      await page.screenshot({
        path: `test-results/uat-round-01/after/UM-rentals-${width}.png`,
        fullPage: true,
      });
    }
    await page.setViewportSize({ width: 390, height: 844 });
    for (const [name, path] of [
      ['물품 조회', 'items'],
      ['내 대여', 'rentals'],
      ['이용 이력', 'history'],
      ['이용 코드', 'code'],
    ]) {
      await nav.getByRole('link', { name, exact: true }).click();
      await expect(page).toHaveURL(new RegExp('/mobile/' + path + '$'));
      await expect(page.getByRole('link', { name: '내 계정', exact: true })).toBeVisible();
      await expect(page.locator('.eco-access-dialog')).toHaveCount(0);
      if (path === 'code') await expect(page.locator('.code-number')).toHaveText('482193');
      else if (path === 'items') await expect(page.locator('.uw-product')).toHaveCount(4);
      else await expect(page.locator('.uw-rental-row')).toHaveCount(path === 'rentals' ? 2 : 1);
      await page.screenshot({
        path: `test-results/uat-round-01/after/UM-${path}.png`,
        fullPage: true,
      });
    }
    await expect(page.locator('.code-number')).toHaveText('482193');
    await page.getByRole('link', { name: '내 계정', exact: true }).click();
    await expect(page).toHaveURL(/mobile\/account$/);
    await expect(page.locator('.uw-member-pass')).toContainText('김민준');
    await page.screenshot({
      path: 'test-results/uat-round-01/after/UM-account.png',
      fullPage: true,
    });
  });
  test('four-digit quantities retain centered summary geometry at 320px', async ({ page }) => {
    await fixture(page);
    await page.route('**/api/v1/rentals/me?**', (route) => {
      const q = new URL(route.request().url()).searchParams,
        pageNumber = Number(q.get('page')),
        size = Number(q.get('size'));
      if (q.get('scope') === 'HISTORY')
        return route.fulfill({
          json: { rentals: [], page: 0, size, totalElements: 0, totalPages: 0 },
        });
      const rentals = Array.from({ length: 1000 }, (_, i) => ({
        rentalId: String(i + 1),
        itemId: String(i + 1),
        itemName: '시험 물품',
        itemTypeName: '우산',
        rentedAt: '2026-01-01T00:00:00Z',
        dueAt: '2026-01-02T00:00:00Z',
        returnedAt: null,
        overdue: true,
      }));
      return route.fulfill({
        json: {
          rentals: rentals.slice(pageNumber * size, (pageNumber + 1) * size),
          page: pageNumber,
          size,
          totalElements: 1000,
          totalPages: Math.ceil(1000 / size),
        },
      });
    });
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto('/mobile/rentals');
    await expect(page.locator('.uw-rental-summary strong')).toHaveText(['1000건', '1000건']);
    const fits = await page.locator('.uw-rental-summary > div').evaluateAll((nodes) =>
      nodes.every((n) => {
        const r = n.getBoundingClientRect(),
          b = n.querySelector('strong')!.getBoundingClientRect();
        return (
          b.left >= r.left &&
          b.right <= r.right &&
          Math.abs((b.left + b.right - r.left - r.right) / 2) < 1
        );
      }),
    );
    expect(fits).toBe(true);
    await page.screenshot({ path: 'test-results/uat-round-01/after/UM-summary-1000.png' });
  });
});
