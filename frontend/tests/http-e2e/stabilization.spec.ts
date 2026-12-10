import { test, expect, type Page } from '@playwright/test';
import { server } from './admin-web-fixture';
import { fixture } from './user-web-fixture';

const shot = async (page: Page, id: string) => {
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator('body')).not.toContainText('물품을 조회하고 있습니다…');
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
    id,
  ).toBe(true);
  await page.screenshot({ path: `test-results/stabilization/after/${id}.png`, fullPage: true });
};

test('UP complete screen inventory', async ({ page }) => {
  await fixture(page);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/mobile/items');
  await expect(page.locator('.uw-product')).toHaveCount(4);
  await shot(page, 'UP-01');
  await page.locator('.uw-product').first().click();
  await expect(page.getByRole('region', { name: '물품 상세' })).toBeVisible();
  await shot(page, 'UP-02');
  await page.getByRole('button', { name: '물품 상세 닫기' }).click();
  await page.getByRole('button', { name: '모바일 이용 안내', exact: true }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await shot(page, 'UP-03');
});
test.describe('UM complete screen inventory', () => {
  test.use({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    userAgent:
      'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148',
  });
  test('all nine screens', async ({ page }) => {
    const state = await fixture(page);
    for (const [id, path, selector] of [
      ['UM-01', 'items', '.uw-product'],
      ['UM-02', 'items/1', '.uw-single-detail'],
      ['UM-05', 'code', '.code-number'],
      ['UM-06', 'rentals', '.uw-rental-row'],
      ['UM-07', 'rentals/11', 'h1'],
      ['UM-08', 'history', 'h1'],
      ['UM-09', 'account', 'h1'],
    ]) {
      await page.goto('/mobile/' + path);
      await expect(page.locator(selector).first()).toBeVisible();
      if (id === 'UM-02') {
        const m = await page.locator('.uw-item-detail > .uw-product-art').evaluate((e) => {
          const a = e.getBoundingClientRect(),
            b = e.querySelector('img')!.getBoundingClientRect();
          return { ratio: a.width / a.height, bottom: b.bottom, edge: a.bottom };
        });
        expect(m.ratio).toBeCloseTo(4 / 3, 1);
        expect(m.bottom).toBeLessThanOrEqual(m.edge + 1);
      }
      await shot(page, id);
    }
    state.signedIn = false;
    await page.goto('/mobile/login');
    await expect(page.getByRole('button', { name: '카카오 로그인', exact: true })).toBeVisible();
    await shot(page, 'UM-03');
    await page.goto('/mobile/signup');
    await expect(page.getByLabel('닉네임', { exact: true })).toBeVisible();
    await shot(page, 'UM-04');
  });
});
for (const [suffix, width, height] of [
  ['PC', 1440, 900],
  ['M', 390, 844],
] as const) {
  test(`AD complete screen inventory ${suffix}`, async ({ page }) => {
    await server(page);
    await page.setViewportSize({ width, height });
    await page.goto('/admin/login');
    await expect(page.getByLabel('관리자 번호')).toBeVisible();
    await shot(page, `AD-01-${suffix}`);
    for (const [id, path] of [
      ['02', ''],
      ['03', 'items'],
      ['07', 'rentals'],
      ['08', 'history'],
      ['09', 'overdue'],
      ['10', 'users'],
      ['12', 'inventory?status=inspection'],
    ]) {
      await page.goto('/admin/' + path);
      await expect(page.locator('.aw-shell')).toBeVisible();
      await shot(page, `AD-${id}-${suffix}`);
      if (id === '03' && suffix === 'M')
        expect(
          await page
            .locator('.aw-row-link')
            .evaluateAll((nodes) =>
              nodes.every(
                (n) =>
                  n.getBoundingClientRect().bottom <=
                  n.closest('td')!.getBoundingClientRect().bottom + 1,
              ),
            ),
        ).toBe(true);
      if (id === '10') {
        await page.getByRole('button', { name: '김민준 상세 보기', exact: true }).first().click();
        await expect(page.locator('.aw-detail')).toBeVisible();
        await shot(page, `AD-11-${suffix}`);
      }
    }
    await page.goto('/admin/items');
    await page.getByRole('button', { name: '물품 등록', exact: true }).click();
    await expect(page.locator('.aw-editor-page')).toBeVisible();
    await shot(page, `AD-04-${suffix}`);
    await page.goto('/admin/items');
    await page.getByRole('button', { name: '공학용 계산기 상세 보기', exact: true }).click();
    await expect(page.locator('.aw-detail')).toBeVisible();
    await shot(page, `AD-06-${suffix}`);
    await page.getByRole('button', { name: '물품 정보 수정', exact: true }).click();
    await expect(page.locator('.aw-editor-page')).toBeVisible();
    await shot(page, `AD-05-${suffix}`);
  });
  test(`S03 returned condition ${suffix}`, async ({ page }) => {
    await server(page);
    await page.setViewportSize({ width, height });
    for (const [condition, label] of [
      ['NORMAL', '정상'],
      ['DAMAGED', '손상'],
      [null, '기록 없음'],
    ] as const) {
      await page.route('**/api/v1/admin/rentals?**', (route) =>
        route.fulfill({
          json: {
            rentals: [
              {
                rentalId: '299',
                userId: '2',
                userName: '시험 이용자',
                itemId: '102',
                itemName: '시험 우산',
                rentalStatus: 'RETURNED',
                rentedAt: '2026-11-01T00:00:00Z',
                dueAt: '2026-11-02T00:00:00Z',
                returnedAt: '2026-11-02T00:00:00Z',
                overdue: false,
                returnCondition: condition,
              },
            ],
            page: 0,
            size: 100,
            totalElements: 1,
            totalPages: 1,
          },
        }),
      );
      await page.goto('/admin/history');
      await page.getByRole('button', { name: '시험 우산 상세 보기', exact: true }).click();
      await expect(page.locator('.aw-detail')).toContainText('반납 당시 상태');
      await expect(page.locator('.aw-detail')).toContainText(label);
      await shot(page, `S03-${condition || 'missing'}-${suffix}`);
    }
  });
}

test('N02 auto refresh preserves an unsaved image after focus leaves the input', async ({
  page,
}) => {
  await page.clock.install();
  await server(page);
  await page.goto('/admin/items');
  await page.getByRole('button', { name: '공학용 계산기 상세 보기', exact: true }).click();
  await page.getByRole('button', { name: '이미지 관리', exact: true }).click();
  const input = page.locator('.aw-image-editor input[type=file]').first();
  await input.setInputFiles({
    name: 'test.png',
    mimeType: 'image/png',
    buffer: Buffer.from(
      'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aN1sAAAAASUVORK5CYII=',
      'base64',
    ),
  });
  await page.locator('h1').click();
  await page.clock.fastForward(16000);
  await expect(page.locator('.aw-image-area[data-dirty="true"]')).toHaveCount(1);
  await expect(page.getByRole('button', { name: '이미지 저장', exact: true })).toBeEnabled();
  await shot(page, 'N02-draft');
});

test('additional admin routes and status dialog', async ({ page }) => {
  await server(page);
  await page.route('**/api/v1/admin/accounts', (r) =>
    r.fulfill({
      json: [
        { adminNumber: '000', name: '시험 대표 관리자', active: true, mustChangePassword: false },
      ],
    }),
  );
  await page.route('**/api/v1/admin/access-log', (r) => r.fulfill({ json: [] }));
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
    for (const section of ['accounts', 'tags']) {
      await page.goto('/admin/' + section);
      await expect(page.locator('.aw-shell')).toBeVisible();
      await shot(page, `extra-${section}-${width}`);
    }
    await page.goto('/admin/items?selected=101');
    await page.getByRole('button', { name: '상태 변경', exact: true }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await shot(page, `extra-status-dialog-${width}`);
  }
});

test('C03 client accepts exactly decimal 2 MB and rejects one byte more', async ({ page }) => {
  await server(page);
  await page.goto('/admin/items');
  await page.getByRole('button', { name: '물품 등록', exact: true }).click();
  const png = Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aN1sAAAAASUVORK5CYII=',
    'base64',
  );
  for (const size of [1_999_999, 2_000_000, 2_000_001]) {
    const buffer = Buffer.alloc(size);
    png.copy(buffer);
    await page
      .locator('input[type=file]')
      .setInputFiles({ name: 'boundary.png', mimeType: 'image/png', buffer });
    if (size <= 2_000_000) {
      await expect(page.getByRole('button', { name: '선택 취소', exact: true })).toBeVisible();
      await expect(page.getByRole('alert')).toHaveCount(0);
    } else {
      await expect(page.getByRole('alert')).toContainText('2 MB (2,000,000바이트)');
      await expect(page.locator('.aw-image-area[data-dirty="true"]')).toHaveCount(0);
    }
  }
  await shot(page, 'C03-client-boundary');
});
