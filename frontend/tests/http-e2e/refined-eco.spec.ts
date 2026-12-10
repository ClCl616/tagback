import { test, expect } from '@playwright/test';
import { fixture } from './user-web-fixture';
import { server } from './admin-web-fixture';

test('PC is public-only even after window resize and direct private navigation', async ({
  page,
}) => {
  const state = await fixture(page);
  const privateRequests: string[] = [];
  page.on('request', (r) => {
    if (/auth\/|rental-codes|rentals\/me/.test(r.url())) privateRequests.push(r.url());
  });
  for (const width of [1440, 1024, 390]) {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
    await page.goto('/mobile/code');
    await expect(page).toHaveURL(/\/mobile\/items$/);
    await expect(page.locator('.uw-product')).toHaveCount(4);
    await expect(page.getByRole('link', { name: '이용 코드 보기' })).toHaveCount(0);
    await expect(page.getByRole('navigation', { name: '모바일 메뉴' })).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    await page.screenshot({ path: `test-results/refined-eco/UP-01-${width}.png` });
  }
  expect(privateRequests).toEqual([]);
  expect(state.codes).toBe(0);
  await page.getByRole('button', { name: '모바일 이용 안내' }).click();
  await expect(page.getByRole('dialog')).toContainText(
    '모바일에서 TagBack 홈페이지에 접속해 주세요.',
  );
});

test('admin reference sizes and forms render without horizontal overflow', async ({ page }) => {
  await server(page);
  for (const width of [1440, 390, 768]) {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
    for (const [id, path] of [
      ['AD-02', '/admin'],
      ['AD-03', '/admin/items'],
      ['AD-07', '/admin/rentals'],
      ['AD-08', '/admin/history'],
      ['AD-10', '/admin/users'],
    ]) {
      await page.goto(path);
      await expect(page.locator('.aw-shell')).toBeVisible();
      if (path === '/admin/items') {
        await expect(page.locator('.aw-list tbody tr').first()).toBeVisible();
        await expect(page.getByText('물품을 조회하고 있습니다…')).toHaveCount(0);
      }
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
        path,
      ).toBe(true);
      await page.screenshot({ path: `test-results/refined-eco/${id}-${width}.png` });
    }
    await page.goto('/admin/items');
    await page.getByRole('button', { name: '물품 등록', exact: true }).click();
    await expect(page.getByRole('heading', { name: '물품 등록', exact: true })).toBeVisible();
    await page.screenshot({ path: `test-results/refined-eco/AD-04-${width}.png` });
  }
});

test('public catalog errors and empty results are distinct and supplied placeholders load', async ({
  page,
}) => {
  const state = await fixture(page);
  await page.setViewportSize({ width: 1440, height: 900 });
  state.failItems = true;
  await page.goto('/mobile/items');
  await expect(page.getByRole('alert')).toBeVisible();
  await page.screenshot({ path: 'test-results/refined-eco/UP-error.png' });
  state.failItems = false;
  await page.getByRole('button', { name: '다시 시도', exact: true }).click();
  await expect(page.locator('.uw-product')).toHaveCount(4);
  expect(
    await page
      .locator('.eco-placeholder')
      .evaluateAll((imgs) => imgs.every((img) => (img as HTMLImageElement).naturalWidth > 0)),
  ).toBe(true);
  await page.getByLabel('물품명 검색').fill('검색 결과 없음');
  await expect(page.getByRole('heading', { name: '검색 결과가 없어요' })).toBeVisible();
  await page.screenshot({ path: 'test-results/refined-eco/UP-no-results.png' });
});

test.describe('mobile user reference', () => {
  test.use({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    userAgent:
      'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148',
  });
  test('catalog, details, code, rentals, history and account preserve API flows', async ({
    page,
  }) => {
    await fixture(page);
    for (const [id, path] of [
      ['UM-01', '/mobile/items'],
      ['UM-02', '/mobile/items?item=1'],
      ['UM-05', '/mobile/code'],
      ['UM-06', '/mobile/rentals'],
      ['UM-07', '/mobile/rentals/11'],
      ['UM-08', '/mobile/history'],
      ['UM-09', '/mobile/account'],
    ]) {
      await page.goto(path);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      await expect(page.locator('.loading')).toHaveCount(0);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
      ).toBe(true);
      await expect(
        page.getByRole('navigation', { name: '모바일 메뉴' }).getByRole('link'),
      ).toHaveCount(4);
      await page.screenshot({ path: `test-results/refined-eco/${id}-390.png` });
    }
  });
});
