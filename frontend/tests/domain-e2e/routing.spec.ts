import { test, expect, type Page } from '@playwright/test';
import { fixture } from '../http-e2e/user-web-fixture';
test.afterEach(async ({ page }) => {
  await page.unrouteAll({ behavior: 'wait' });
});
async function localOrigins(page: Page) {
  // All requests for the two production-named origins are intercepted. No DNS/server writes.
  await page.route(/^https:\/\/(m\.)?tagback\.chiro1\.cloud\//, async (route) => {
    const url = new URL(route.request().url());
    if (url.pathname.startsWith('/api/')) return route.fallback();
    const response = await route.fetch({
      url: 'http://127.0.0.1:5176' + url.pathname + url.search,
    });
    await route.fulfill({ response });
  });
}
test('PC mobile domain returns to public apex without a session request', async ({ page }) => {
  await fixture(page);
  await localOrigins(page);
  const privateRequests: string[] = [];
  page.on('request', (r) => {
    if (r.url().includes('/auth/session')) privateRequests.push(r.url());
  });
  await page.goto('https://m.tagback.chiro1.cloud/mobile/code');
  await expect(page).toHaveURL('https://tagback.chiro1.cloud/mobile/items');
  await expect(page.locator('.uw-product')).toHaveCount(4);
  expect(privateRequests).toEqual([]);
});
test.describe('mobile', () => {
  test.use({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) Mobile/15E148',
  });
  test('fresh mobile redirects once, preserves query and stays mobile on rotation', async ({
    page,
  }) => {
    const state = await fixture(page);
    state.signedIn = false;
    await localOrigins(page);
    await page.goto('https://tagback.chiro1.cloud/mobile/items?q=우산');
    await expect(page).toHaveURL(
      'https://m.tagback.chiro1.cloud/mobile/items?q=%EC%9A%B0%EC%82%B0',
    );
    await expect(page.getByRole('navigation', { name: '모바일 메뉴' })).toBeVisible();
    await page.setViewportSize({ width: 844, height: 390 });
    await expect(page.getByRole('link', { name: '이용 코드', exact: true })).toBeVisible();
    expect(new URL(page.url()).hostname).toBe('m.tagback.chiro1.cloud');
    await page.screenshot({ path: 'test-results/uat-round-01/after/domain-mobile-rotated.png' });
  });
  test('legacy apex session survives and new OAuth starts only on mobile cookie host', async ({
    page,
  }) => {
    const state = await fixture(page);
    await localOrigins(page);
    await page.goto('https://tagback.chiro1.cloud/mobile/code');
    await expect(page.locator('.code-number')).toHaveText('482193');
    expect(new URL(page.url()).hostname).toBe('tagback.chiro1.cloud');
    await page.getByRole('link', { name: '내 계정', exact: true }).click();
    await page.getByRole('button', { name: '로그아웃', exact: true }).click();
    await page
      .getByRole('navigation', { name: '모바일 메뉴' })
      .getByRole('link', { name: '이용 코드', exact: true })
      .click();
    await expect(page.getByRole('button', { name: '카카오 로그인', exact: true })).toBeVisible();
    await page.getByRole('button', { name: '카카오 로그인', exact: true }).click();
    await expect(page).toHaveURL('https://m.tagback.chiro1.cloud/mobile/login');
  });
});
