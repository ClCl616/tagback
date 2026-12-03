import { test, expect, type Page } from '@playwright/test';

import { server } from './admin-web-fixture';

test('admin login form keeps a readable width and follows field order', async ({ page }) => {
  await server(page);
  for (const width of [320, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/admin/login');
    const number = page.getByLabel('관리자 번호');
    await expect(number).toBeFocused();
    const form = await page.locator('form.aw-card').boundingBox();
    expect(form!.width).toBeLessThanOrEqual(480);
    expect(form!.x).toBeGreaterThanOrEqual(0);
    expect(form!.x + form!.width).toBeLessThanOrEqual(width);
    await page.keyboard.press('Tab');
    await expect(page.getByLabel('관리자 비밀번호')).toBeFocused();
  }
});

test('admin login preserves its requested destination and does not offer administrator signup', async ({
  page,
}) => {
  const state = await server(page);
  state.signedIn = false;
  await page.goto('/admin/tags?selected=102');
  await page.getByRole('link', { name: '로그인', exact: true }).click();
  await expect(page.getByRole('link', { name: '회원가입' })).toHaveCount(0);
  await page.getByLabel('관리자 번호').fill('000');
  await page.getByLabel('관리자 비밀번호').fill('test-admin-password');
  await page.getByRole('button', { name: '관리자 로그인', exact: true }).click();
  await expect(page).toHaveURL(/\/admin\/tags\?selected=102$/);
  await expect(page.getByRole('complementary', { name: '물품 상세' })).toContainText('우산');
});
test('overview links, direct details, history and same-name users preserve identity and navigation', async ({
  page,
}) => {
  await server(page);
  await page.goto('/admin');
  await expect(page.getByRole('heading', { name: '운영 현황', exact: true })).toBeVisible();
  await expect(page.getByRole('region', { name: '운영 수량' })).toContainText(/전체 물품\s*4/);
  await expect(page.getByRole('region', { name: '운영 수량' }).getByRole('link')).toHaveCount(5);
  await page.getByRole('link', { name: 'NFC 태그 관리', exact: true }).click();
  await expect(page).toHaveURL(/\/admin\/tags$/);
  await expect(page.getByRole('button', { name: '우산 상세 보기' })).toBeVisible();
  await page.goto('/admin/users?selected=2');
  const detail = page.getByRole('complementary', { name: '사용자 상세' });
  await expect(detail).toContainText('학생');
  await expect(detail).toContainText('보조배터리');
  await expect(detail).not.toContainText('공학용 계산기');
  await detail.getByRole('link', { name: '이용 이력 보기' }).click();
  await expect(page).toHaveURL(/user=2/);
  await page.getByRole('button', { name: '우산 상세 보기' }).click();
  await expect(page.getByRole('complementary', { name: '대여 상세' })).toContainText(
    '반납 기한을 넘겨',
  );
  await expect(page.getByRole('button', { name: '반납 확정' })).toHaveCount(0);
  await page.goto('/admin/items?q=우산&selected=102');
  await expect(page.getByRole('complementary', { name: '물품 상세' })).toContainText('태그 미등록');
  await page.getByRole('button', { name: '물품 상세 닫기' }).click();
  await expect(page.getByLabel('물품 검색', { exact: true })).toHaveValue('우산');
  await page.reload();
  await expect(page.getByLabel('물품 검색', { exact: true })).toHaveValue('우산');
});
test('web creates pending item without a reader or UID field', async ({ page }) => {
  const state = await server(page);
  await page.goto('/admin/items');
  await page.getByRole('button', { name: '물품 등록', exact: true }).click();
  const dialog = page.getByRole('region', { name: '물품 등록', exact: true });
  await expect(dialog.getByLabel('NFC 태그 UID')).toHaveCount(0);
  await dialog.getByLabel('물품명', { exact: true }).fill('새 우산');
  await dialog.getByLabel('물품 종류', { exact: true }).selectOption('1');
  await dialog.getByRole('button', { name: '등록하기' }).click();
  await expect(dialog).toHaveCount(0);
  expect(state.creates).toBe(1);
  expect(state.attaches).toBe(0);
  await page.getByRole('button', { name: '새 우산 상세 보기' }).click();
  await expect(page.getByRole('complementary', { name: '물품 상세' })).toContainText(
    '태그 등록 대기',
  );
  await page.getByRole('button', { name: '물품 정보 수정' }).click();
  await expect(page.getByRole('region', { name: '물품 수정' })).toContainText('키오스크');
  await expect(page.getByLabel('NFC 태그 UID')).toHaveCount(0);
});
test('lost create response blocks resubmission and refresh failure does not repeat a saved mutation', async ({
  page,
}) => {
  const state = await server(page);
  state.loseCreate = true;
  await page.goto('/admin/items');
  await page.getByRole('button', { name: '물품 등록', exact: true }).click();
  const dialog = page.getByRole('region', { name: '물품 등록', exact: true });
  await dialog.getByLabel('물품명', { exact: true }).fill('응답 유실 물품');
  await dialog.getByLabel('물품 종류', { exact: true }).selectOption('1');
  await dialog.getByRole('button', { name: '등록하기' }).click();
  await expect(dialog).toContainText('저장 결과를 확인하지 못했습니다');
  await expect(dialog.getByRole('button', { name: '등록하기' })).toBeDisabled();
  await dialog.getByRole('button', { name: '닫기', exact: true }).last().click();
  await expect(page.getByRole('button', { name: '응답 유실 물품 상세 보기' })).toBeVisible();
  expect(state.creates).toBe(1);
  await page.getByRole('button', { name: '물품 등록', exact: true }).click();
  state.loseCreate = false;
  await dialog.getByLabel('물품명', { exact: true }).fill('저장 후 갱신 실패');
  await dialog.getByLabel('물품 종류', { exact: true }).selectOption('1');
  state.failRefresh = true;
  await dialog.getByRole('button', { name: '등록하기' }).click();
  await expect(page.getByRole('status').filter({ hasText: '태그 등록 대기로 저장' })).toBeVisible();
  await expect(page.getByRole('alert')).toBeVisible();
  state.failRefresh = false;
  await page.getByRole('button', { name: '다시 시도' }).click();
  expect(state.creates).toBe(2);
  await expect(page.getByRole('button', { name: '저장 후 갱신 실패 상세 보기' })).toBeVisible();
});
test('unknown status response is reconciled, restricted deletion disabled and eligible deletion confirmed', async ({
  page,
}) => {
  const state = await server(page);
  await page.goto('/admin/items?selected=101');
  await page.getByRole('button', { name: '상태 변경', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: '상태 변경', exact: true });
  await dialog.getByLabel('변경할 상태').selectOption('inspection');
  await dialog.getByLabel('변경 사유').fill('점검 필요');
  state.loseStatus = true;
  await dialog.getByRole('button', { name: '상태 저장' }).click();
  await expect(dialog.getByRole('button', { name: '상태 저장' })).toBeDisabled();
  await dialog.getByRole('button', { name: '현재 상태 확인' }).click();
  await expect(dialog).toContainText('변경 사유의 저장 여부는');
  await dialog.getByRole('button', { name: '목록 다시 확인' }).click();
  await expect(page.getByRole('complementary', { name: '물품 상세' })).toContainText('점검 중');
  expect(state.statusWrites).toBe(1);
  await page.goto('/admin/items?selected=102');
  await page.getByRole('button', { name: '물품 삭제', exact: true }).click();
  await expect(page.getByRole('button', { name: '취소', exact: true })).toBeFocused();
  await page.getByRole('button', { name: '삭제 확인', exact: true }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  expect(state.deletes).toBe(1);
});
test('web tag screen directs both new connections and replacements to kiosk', async ({ page }) => {
  const state = await server(page);
  for (const id of ['101', '102']) {
    await page.goto('/admin/tags?selected=' + id);
    await expect(page.getByRole('complementary', { name: '물품 상세' })).toContainText('키오스크');
    await expect(page.getByLabel('NFC 태그 UID')).toHaveCount(0);
  }
  expect(state.attaches).toBe(0);
});
test('session changes clear open drafts, logout returns to login and USER has no admin data', async ({
  page,
}) => {
  const state = await server(page);
  await page.goto('/admin/items');
  await page.getByRole('button', { name: '물품 등록', exact: true }).click();
  await page.getByLabel('물품명', { exact: true }).fill('개인 초안');
  state.userId = '5';
  await page.evaluate(() => window.dispatchEvent(new Event('focus')));
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.locator('.aw-operator')).toContainText('대표 관리자');
  state.role = 'USER';
  await page.evaluate(() => window.dispatchEvent(new Event('focus')));
  await expect(page.getByRole('heading', { name: '관리자 권한이 필요해요' })).toBeVisible();
  await expect(page.getByRole('table')).toHaveCount(0);
  state.role = 'ADMIN';
  await page.getByRole('button', { name: '다시 시도' }).click();
  await page.getByRole('button', { name: '로그아웃', exact: true }).click();
  await expect(page).toHaveURL(/\/admin\/login/);
  await expect(page.getByRole('heading', { name: '관리자 로그인' })).toBeVisible();
  await expect(page.getByRole('navigation', { name: '관리자 메뉴' })).toHaveCount(0);
});
test('admin layout, dialogs and focus remain usable on narrow and wide screens', async ({
  page,
}) => {
  test.setTimeout(90000);
  await server(page);
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 950 });
    for (const path of [
      '/admin',
      '/admin/items',
      '/admin/items?selected=104',
      '/admin/tags?selected=102',
      '/admin/rentals?selected=302',
      '/admin/history',
      '/admin/users?selected=2',
    ]) {
      await page.goto(path);
      await expect(page.locator('.aw-heading h1')).toBeVisible();
      if (path === '/admin/items')
        await expect(page.locator('.aw-list .aw-table-wrap tbody tr').first()).toBeVisible();
      await expect(page.getByRole('alert')).toHaveCount(0);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
        width + ' ' + path,
      ).toBe(true);
      if (
        [390, 1440].includes(width) &&
        [
          '/admin',
          '/admin/items',
          '/admin/tags?selected=102',
          '/admin/rentals?selected=302',
        ].includes(path)
      )
        await page.screenshot({
          path:
            'test-results/admin-' +
            width +
            '-' +
            path.replaceAll('/', '-').replaceAll('?', '-').replaceAll('=', '-') +
            '.png',
          fullPage: true,
        });
    }
    await page.goto('/admin/items');
    await page.getByRole('button', { name: '물품 등록', exact: true }).click();
    await expect(page.getByLabel('물품명', { exact: true })).toBeFocused();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(
      true,
    );
    await page.keyboard.press('Escape');
    await expect(page.getByRole('button', { name: '물품 등록', exact: true })).toBeFocused();
  }
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/admin/items');
  await page.evaluate(() => {
    document.body.style.zoom = '2';
  });
  await page.getByRole('button', { name: '물품 등록', exact: true }).click();
  for (let index = 0; index < 12; index++) {
    await page.keyboard.press('Tab');
    expect(
      await page.evaluate(
        () => !!document.activeElement && document.activeElement.getBoundingClientRect().width > 0,
      ),
    ).toBe(true);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(
    true,
  );
  await page
    .getByRole('region', { name: '물품 등록', exact: true })
    .getByRole('button', { name: '닫기', exact: true })
    .first()
    .focus();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: '물품 등록', exact: true })).toBeFocused();
});
