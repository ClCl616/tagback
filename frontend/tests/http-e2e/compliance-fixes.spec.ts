import { test, expect, type Page } from '@playwright/test';
import { fixture } from './user-web-fixture';
import { server } from './admin-web-fixture';

const photo = {
  name: 'preview.png',
  mimeType: 'image/png',
  buffer: Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aN1sAAAAASUVORK5CYII=',
    'base64',
  ),
};
const capture = (page: Page, name: string) =>
  page.screenshot({ path: `test-results/compliance-fixes/after/${name}.png`, fullPage: true });

test.describe('phone orientation', () => {
  test.use({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    userAgent:
      'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148',
  });
  test('F01 keeps code, private destination and issuance on rotation', async ({ page }) => {
    const state = await fixture(page);
    await page.goto('/mobile/code');
    await expect(page.locator('.code-number')).toBeVisible();
    const issued = state.codes;
    for (const [width, height] of [
      [844, 390],
      [390, 844],
    ]) {
      await page.setViewportSize({ width, height });
      await expect(page).toHaveURL(/\/mobile\/code$/);
      await expect(page.locator('.code-number')).toBeVisible();
      await expect(page.getByRole('navigation', { name: '모바일 메뉴' })).toBeVisible();
      await capture(page, `F01-code-${width}`);
      expect(state.codes).toBe(issued);
    }
    await page.goto('/mobile/rentals/11');
    await page.setViewportSize({ width: 844, height: 390 });
    await expect(page).toHaveURL(/\/mobile\/rentals\/11$/);
    await expect(page.getByRole('heading', { name: '대여 상세' })).toBeVisible();
    await capture(page, 'F01-rental-landscape');
  });
});

test('F02/F03 preserve empty-result cause and detail exit for empty/error data', async ({
  page,
}) => {
  await fixture(page);
  let mode = 'rented';
  await page.route('**/api/v1/catalog/items?**', (route) =>
    mode === 'error'
      ? route.fulfill({ status: 500, json: { error: { code: 'ERROR', message: '시험 오류' } } })
      : route.fulfill({
          json: {
            items:
              mode === 'empty'
                ? []
                : [
                    {
                      itemId: '2',
                      itemTypeId: '1',
                      itemName: '대여 중 물품',
                      itemTypeName: '공학용 계산기',
                      status: 'RENTED',
                    },
                  ],
            page: 0,
            size: 100,
            totalElements: mode === 'empty' ? 0 : 1,
            totalPages: mode === 'empty' ? 0 : 1,
          },
        }),
  );
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/mobile/items?available=true');
  await expect(page.getByText('대여 가능한 물품이 없어요', { exact: true })).toBeVisible();
  await capture(page, 'F02-available-empty');
  await page.getByRole('button', { name: '필터 해제' }).click();
  await expect(page.locator('.uw-product')).toHaveCount(1);
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
    for (const state of ['rented', 'empty', 'error']) {
      mode = state;
      await page.goto('/mobile/items?available=true&item=2');
      const close = page.getByRole('button', { name: '물품 상세 닫기' });
      await expect(close).toBeVisible();
      if (state === 'rented')
        await expect(page.getByText('대여 중 물품', { exact: true })).toBeVisible();
      if (state === 'empty')
        await expect(page.getByText('물품을 찾을 수 없어요', { exact: true })).toBeVisible();
      if (state === 'error') await expect(page.getByRole('alert')).toBeVisible();
      await capture(page, `F03-${state}-${width}`);
      await close.click();
      await expect(page.getByLabel('물품명 검색')).toBeVisible();
      expect(new URL(page.url()).searchParams.has('item')).toBe(false);
    }
  }
});

for (const width of [1440, 390]) {
  test(`F04 preview cancel and image-only retry never duplicates creation ${width}`, async ({
    page,
  }) => {
    const state = await server(page);
    let uploads = 0,
      fail = true;
    await page.route('**/api/v1/items/*/image', (route) => {
      uploads++;
      return fail
        ? route.fulfill({
            status: 500,
            json: { error: { code: 'ERROR', message: '이미지 시험 오류' } },
          })
        : route.fulfill({ status: 204 });
    });
    await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
    await page.goto('/admin/items');
    await page.getByRole('button', { name: '물품 등록', exact: true }).click();
    await page.getByLabel('물품명', { exact: true }).fill('이미지 시험 물품');
    await page.getByLabel('물품 종류', { exact: true }).selectOption('1');
    await page.getByLabel('개별 이미지', { exact: true }).setInputFiles(photo);
    await expect(page.getByAltText('개별 이미지 미리보기')).toBeVisible();
    expect(uploads).toBe(0);
    await page.getByRole('button', { name: '선택 취소' }).click();
    await expect(page.getByAltText('개별 이미지 미리보기')).toHaveCount(0);
    expect(uploads).toBe(0);
    await page.getByLabel('개별 이미지', { exact: true }).setInputFiles(photo);
    await capture(page, `F04-create-preview-${width}`);
    await page.getByRole('button', { name: '등록하기' }).click();
    await expect(page.getByRole('alert')).toBeVisible();
    await expect(page.getByAltText('개별 이미지 미리보기')).toBeVisible();
    expect(state.creates).toBe(1);
    expect(uploads).toBe(1);
    await capture(page, `F04-partial-failure-${width}`);
    fail = false;
    await page.getByRole('button', { name: '이미지 저장', exact: true }).click();
    await expect(page.locator('.aw-editor-page')).toHaveCount(0);
    expect(state.creates).toBe(1);
    expect(uploads).toBe(2);
  });

  test(`F04/F09 detail preview and explicit removal target ${width}`, async ({ page }) => {
    await server(page);
    const writes: string[] = [];
    let fail = false;
    await page.route(/\/api\/v1\/(items|item-types)\/\d+\/image$/, (route) => {
      writes.push(route.request().method() + ' ' + new URL(route.request().url()).pathname);
      return fail
        ? route.fulfill({ status: 500, json: { error: { code: 'ERROR', message: '시험 오류' } } })
        : route.fulfill({ status: 204 });
    });
    await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
    await page.goto('/admin/items?selected=101');
    await page.getByRole('button', { name: '이미지 관리', exact: true }).click();
    await page.getByLabel('개별 이미지', { exact: true }).setInputFiles(photo);
    await expect(page.getByAltText('개별 이미지 미리보기')).toBeVisible();
    expect(writes).toEqual([]);
    fail = true;
    await page.getByRole('button', { name: '이미지 저장', exact: true }).click();
    await expect(page.getByRole('alert')).toBeVisible();
    await expect(page.getByAltText('개별 이미지 미리보기')).toBeVisible();
    await capture(page, `F04-detail-preview-error-${width}`);
    await page.getByRole('button', { name: '선택 취소' }).click();
    fail = false;
    await page.getByRole('button', { name: '종류 대표 이미지 제거', exact: true }).click();
    await expect(page.getByRole('group', { name: '이미지 제거 확인' })).toBeVisible();
    expect(writes).toHaveLength(1);
    await capture(page, `F09-type-confirm-${width}`);
    await page.getByRole('button', { name: '제거 확인', exact: true }).click();
    await expect(page.getByRole('group', { name: '이미지 제거 확인' })).toHaveCount(0);
    expect(writes.at(-1)).toBe('DELETE /api/v1/item-types/1/image');
    await page.getByRole('button', { name: '개별 이미지 제거', exact: true }).click();
    await page.getByRole('button', { name: '제거 확인', exact: true }).click();
    await expect(page.getByRole('group', { name: '이미지 제거 확인' })).toHaveCount(0);
    expect(writes.at(-1)).toBe('DELETE /api/v1/items/101/image');
  });
}

test('F05/F08 detail frame and responsive profiles including login', async ({ page }) => {
  await server(page);
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
    for (const path of ['/admin/login', '/admin/items?selected=101']) {
      await page.goto(path);
      const shell = page.locator('.admin-web');
      await expect(shell).toHaveAttribute(
        'data-tb-profile',
        width === 390 ? 'admin-mobile' : 'admin-pc',
      );
      await expect(page.locator('h1')).toHaveCSS('font-size', width === 390 ? '24px' : '28px');
      if (path.includes('selected')) {
        await expect(page.locator('.aw-item-art img')).toBeVisible();
        await expect(page.getByText('물품을 조회하고 있습니다…', { exact: true })).toHaveCount(0);
        const frame = await page.locator('.aw-item-art').evaluate((e) => {
          const r = e.getBoundingClientRect();
          const s = getComputedStyle(e);
          return {
            width: r.width,
            height: r.height,
            radius: s.borderRadius,
            fit: getComputedStyle(e.querySelector('img')!).objectFit,
          };
        });
        expect(frame.width).toBeGreaterThan(180);
        expect(frame.width / frame.height).toBeCloseTo(4 / 3, 2);
        expect(frame.radius).toBe('12px');
        expect(frame.fit).toBe('contain');
        await capture(page, `F05-detail-${width}`);
      } else await capture(page, `F08-login-${width}`);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
      ).toBe(true);
    }
  }
});

test('F06 mobile menu enters links, Escape restores toggle and same-page closes', async ({
  page,
}) => {
  await server(page);
  for (const width of [390, 768, 1023]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/admin/items');
    const toggle = page.getByRole('button', { name: '관리자 메뉴 열기' });
    await toggle.click();
    await expect(page.locator('.aw-sidebar nav a').first()).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(page.locator('.aw-sidebar nav a').nth(1)).toBeFocused();
    await capture(page, `F06-menu-${width}`);
    await page.keyboard.press('Escape');
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(toggle).toBeFocused();
    await toggle.click();
    await page.getByRole('link', { name: '물품 관리', exact: true }).click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  }
  await page.setViewportSize({ width: 1024, height: 844 });
  await expect(page.locator('.aw-sidebar')).toBeVisible();
});

test('F04 edit retries only image and F09 keeps individual/type fallback independent', async ({
  page,
}) => {
  await server(page);
  let patches = 0,
    puts = 0,
    fail = true;
  let individual = '/api/v1/catalog/images/11111111-1111-1111-1111-111111111111';
  let typeImage = '/api/v1/catalog/images/22222222-2222-2222-2222-222222222222';
  await page.route('**/api/v1/items/101', async (route) => {
    if (route.request().method() === 'PATCH') patches++;
    await route.fulfill({
      json: {
        itemId: '101',
        itemName: '사진 시험 물품',
        itemTypeId: '1',
        itemTypeName: '공용 물품',
        status: 'AVAILABLE',
        imageUrl: individual || null,
        typeImageUrl: typeImage || null,
      },
    });
  });
  await page.route('**/api/v1/catalog/images/**', (route) =>
    route.fulfill({ contentType: 'image/png', body: photo.buffer }),
  );
  await page.route(/\/api\/v1\/(items|item-types)\/\d+\/image$/, async (route) => {
    if (route.request().method() === 'PUT') {
      puts++;
      return fail
        ? route.fulfill({ status: 500, json: { error: { code: 'ERROR', message: '시험 오류' } } })
        : route.fulfill({ status: 204 });
    }
    if (route.request().url().includes('/item-types/')) typeImage = '';
    else individual = '';
    return route.fulfill({ status: 204 });
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/admin/items?selected=101');
  await page.getByRole('button', { name: '물품 정보 수정' }).click();
  await page
    .locator('.aw-editor-page')
    .getByLabel('개별 이미지', { exact: true })
    .setInputFiles(photo);
  await expect(page.getByAltText('개별 이미지 미리보기')).toBeVisible();
  await capture(page, 'F04-edit-preview-390');
  expect(patches).toBe(0);
  expect(puts).toBe(0);
  await page.getByRole('button', { name: '변경사항 저장' }).click();
  await expect(page.getByRole('alert')).toBeVisible();
  expect(patches).toBe(1);
  expect(puts).toBe(1);
  fail = false;
  await page.getByRole('button', { name: '이미지 저장', exact: true }).click();
  await expect(page.locator('.aw-editor-page')).toHaveCount(0);
  expect(patches).toBe(1);
  expect(puts).toBe(2);
  await expect(page.locator('.aw-item-art img')).toHaveAttribute('src', individual);
  await page.getByRole('button', { name: '이미지 관리', exact: true }).click();
  await page.getByRole('button', { name: '개별 이미지 제거', exact: true }).click();
  await page.getByRole('button', { name: '제거 확인', exact: true }).click();
  await expect(page.locator('.aw-item-art img')).toHaveAttribute('src', typeImage);
  await capture(page, 'F09-type-fallback-390');
  await page.getByRole('button', { name: '종류 대표 이미지 제거', exact: true }).click();
  await page.getByRole('button', { name: '제거 확인', exact: true }).click();
  await expect(page.locator('.aw-item-art img')).toHaveClass(/eco-placeholder/);
  await capture(page, 'F09-placeholder-390');
});

test('image processing disables duplicate writes and cancelled selection sends nothing', async ({
  page,
}) => {
  await server(page);
  let calls = 0;
  let release: () => void = () => {};
  await page.route('**/api/v1/items/101/image', async (route) => {
    calls++;
    await new Promise<void>((resolve) => {
      release = resolve;
    });
    await route.fulfill({ status: 204 });
  });
  await page.goto('/admin/items?selected=101');
  await page.getByRole('button', { name: '이미지 관리', exact: true }).click();
  await page.getByLabel('개별 이미지', { exact: true }).setInputFiles(photo);
  await page.getByRole('button', { name: '선택 취소' }).click();
  expect(calls).toBe(0);
  await page.getByLabel('개별 이미지', { exact: true }).setInputFiles(photo);
  await page.getByRole('button', { name: '이미지 저장', exact: true }).click();
  await expect.poll(() => calls).toBe(1);
  await expect(page.getByRole('button', { name: '저장 중…', exact: true })).toBeDisabled();
  await expect(page.getByRole('button', { name: '개별 이미지 제거', exact: true })).toBeDisabled();
  release();
  await expect(page.getByAltText('개별 이미지 미리보기')).toHaveCount(0);
  expect(calls).toBe(1);
});
