import { test, expect } from '@playwright/test';
import { server } from './admin-web-fixture';
import { fixture } from './user-web-fixture';
const phase = process.env.UAT2_PHASE || 'after';
test('UAT2 baseline views', async ({ page, browser }) => {
  await server(page);
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
    for (const [label, url] of [
      ['dashboard', '/admin'],
      ['detail', '/admin/items?selected=101'],
      ['users', '/admin/users'],
    ]) {
      await page.goto(url);
      await expect(page.locator('.aw-shell')).toBeVisible();
      if (label === 'detail') await expect(page.locator('.aw-item-art')).toBeVisible();
      await page.screenshot({
        path: `test-results/uat-round-02/${phase}/${label}-${width}.png`,
        fullPage: true,
      });
    }
  }
  const c = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) Mobile/15E148',
  });
  const m = await c.newPage();
  await fixture(m);
  await m.goto('/mobile/rentals');
  await expect(m.locator('.uw-rental-summary')).toBeVisible();
  await m.screenshot({ path: `test-results/uat-round-02/${phase}/rentals.png`, fullPage: true });
  await c.close();
});

test('UAT2 refresh retains detail DOM, search and image draft', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await server(page);
  await page.goto('/admin/items?selected=101');
  await expect(page.locator('.aw-item-art')).toBeVisible();
  await page.evaluate(() => {
    (document.querySelector('.aw-item-art') as HTMLElement).dataset.probe = 'preserved';
  });
  await page.waitForTimeout(16500);
  await expect(page.locator('.aw-item-art')).toHaveAttribute('data-probe', 'preserved');
  await page.getByRole('button', { name: '이미지 관리', exact: true }).click();
  await page.getByLabel('개별 이미지', { exact: true }).setInputFiles({
    name: 'test.png',
    mimeType: 'image/png',
    buffer: Buffer.from(
      'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/l9sAAAAASUVORK5CYII=',
      'base64',
    ),
  });
  await expect(page.getByAltText('개별 이미지 미리보기')).toBeVisible();
  await page.getByRole('button', { name: '새로고침', exact: true }).click();
  await expect(page.getByAltText('개별 이미지 미리보기')).toBeVisible();
  await expect(page.locator('.aw-item-art')).toHaveAttribute('data-probe', 'preserved');
});

test('UAT2 PC modal and mobile sheet preserve catalogue and close focus', async ({
  page,
  browser,
}) => {
  await fixture(page);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/mobile/items');
  await page.getByRole('button', { name: '로그인', exact: true }).click();
  await expect(page.getByRole('dialog', { name: '로그인', exact: true })).toBeVisible();
  await page.screenshot({ path: 'test-results/uat-round-02/after/pc-login.png' });
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: '로그인', exact: true })).toBeFocused();
  const c = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) Mobile/15E148',
  });
  const m = await c.newPage();
  const state = await fixture(m);
  state.signedIn = false;
  await m.goto('/mobile/items');
  const original = m.url();
  await m
    .getByRole('navigation', { name: '모바일 메뉴' })
    .getByRole('link', { name: '이용 코드' })
    .click();
  await expect(m.locator('.uw-login-overlay.is-sheet')).toBeVisible();
  expect(m.url()).toBe(original);
  await m.locator('.uw-login-overlay').evaluate(async (e) => {
    await Promise.all(e.getAnimations().map((a) => a.finished));
  });
  await m.screenshot({ path: 'test-results/uat-round-02/after/mobile-login.png' });
  await m.getByRole('button', { name: '로그인 닫기' }).click();
  await expect(m.locator('dialog')).toHaveCount(0);
  await c.close();
});

test('UAT2 PC signup completion stays public and never issues a mobile code', async ({ page }) => {
  const state = await fixture(page);
  state.signedIn = false;
  await page.route('**/api/v1/auth/kakao/pending', (r) =>
    r.fulfill({ json: { needsSignup: true, nickname: 'PC 가입 시험', next: '/mobile/items' } }),
  );
  await page.route('**/api/v1/auth/kakao/complete', (r) => {
    state.signedIn = true;
    return r.fulfill({ json: { userId: state.userId, next: '/mobile/items' } });
  });
  await page.goto('/mobile/signup');
  await page.getByLabel('직업', { exact: true }).selectOption({ label: '학생' });
  await page.getByRole('button', { name: '가입 완료', exact: true }).click();
  await expect(page).toHaveURL(/\/mobile\/items$/);
  await expect(page.locator('.uw-product')).toHaveCount(4);
  expect(state.codes).toBe(0);
  await expect(page.getByRole('navigation', { name: '모바일 메뉴' })).toHaveCount(0);
});

test('UAT2 login modal traps focus and retains retry after network failure', async ({ page }) => {
  await fixture(page);
  await page.route('**/api/v1/auth/kakao/start', (r) =>
    r.fulfill({
      status: 503,
      json: { error: { code: 'OAUTH_UNAVAILABLE', message: '인증 서버 연결 실패' } },
    }),
  );
  await page.goto('/mobile/items');
  await page.getByRole('button', { name: '로그인', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: '로그인', exact: true });
  await page.getByRole('button', { name: '로그인 닫기' }).focus();
  await page.keyboard.press('Shift+Tab');
  await expect(dialog.getByRole('link', { name: '물품 둘러보기' })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: '로그인 닫기' })).toBeFocused();
  await page.getByRole('button', { name: '카카오 로그인', exact: true }).click();
  await expect(page.getByRole('dialog')).toHaveCount(2);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeVisible();
  await expect(page.getByRole('button', { name: '카카오 로그인', exact: true })).toBeEnabled();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: '로그인', exact: true })).toBeFocused();
});
