import { fitsViewport } from './viewport-check';
import { test, expect, type Page } from '@playwright/test';

async function host(page: Page, lose = false, many = false) {
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.addInitScript(
    ({ lose, many }) => {
      let listener: ((read: any) => void) | undefined,
        lost = false,
        connected = false;
      const calls: any[] = [];
      Object.assign(window, {
        adminCalls: calls,
        adminScan: () =>
          listener?.({
            uid: 'AABBCCDD',
            proof: {
              bridgeId: 'test',
              uid: 'AABBCCDD',
              issuedAt: Date.now(),
              nonce: crypto.randomUUID(),
              signature: 'a'.repeat(64),
            },
          }),
        tagbackKioskHost: {
          version: 2,
          platform: 'windows',
          capabilities: { transport: 1 },
          reader: {
            subscribe(next: any, options: any) {
              listener = next;
              options.onStatus('connected');
              return () => {
                listener = undefined;
              };
            },
          },
          async request(message: any) {
            const c = message.command;
            calls.push(c);
            let data: any = null,
              status = 200;
            switch (c.action) {
              case 'admin-login':
                if (c.password !== 'test-admin-password') {
                  status = 401;
                  data = { error: { message: '관리자 비밀번호가 일치하지 않습니다.' } };
                  break;
                }
                data = {
                  adminHandle: 'opaque-admin',
                  sessionId: 'shared-session',
                  expiresAt: new Date(Date.now() + 600000).toISOString(),
                  adminNumber: '000',
                  name: '대표 관리자',
                  mustChangePassword: false,
                };
                break;
              case 'admin-api': {
                const path = c.path.split('?')[0];
                const items = [
                  {
                    itemId: '1',
                    itemTypeId: '1',
                    itemName: '새 우산',
                    itemTypeName: '우산',
                    status: connected ? 'AVAILABLE' : 'TAG_PENDING',
                  },
                  {
                    itemId: '2',
                    itemTypeId: '1',
                    itemName: '대여 중 우산',
                    itemTypeName: '우산',
                    status: 'RENTED',
                  },
                ];
                if (path.endsWith('/auth/session'))
                  data = {
                    sessionId: 'shared-session',
                    channel: 'KIOSK',
                    expiresAt: new Date(Date.now() + 600000).toISOString(),
                    adminNumber: '000',
                    name: '대표 관리자',
                    mustChangePassword: false,
                  };
                else if (path === '/api/v1/item-types')
                  data = { itemTypes: [{ itemTypeId: '1', itemTypeName: '우산' }] };
                else if (path === '/api/v1/items/1') data = items[0];
                else if (path === '/api/items/1/tag')
                  data = {
                    tag: connected ? { itemId: 1, uid: 'AABBCCDD', status: 'ACTIVE' } : null,
                  };
                else {
                  const key = path.endsWith('/users')
                    ? 'users'
                    : path.endsWith('/rentals')
                      ? 'rentals'
                      : 'items';
                  const all = many
                    ? Array.from({ length: 20 }, (_, i) => ({
                        ...items[0],
                        itemId: String(i + 1),
                        itemName: `시험 물품 ${i + 1} `.padEnd(100, '가'),
                      }))
                    : items;
                  const query = new URLSearchParams(c.path.split('?')[1]);
                  const rows =
                    key === 'items'
                      ? all.filter((r) => r.itemName.includes(query.get('keyword') || ''))
                      : [];
                  const page = Number(query.get('page') || 0),
                    size = Number(query.get('size') || 100);
                  data = {
                    [key]: rows.slice(page * size, (page + 1) * size),
                    page,
                    size,
                    totalElements: rows.length,
                    totalPages: Math.ceil(rows.length / size),
                  };
                }
                break;
              }
              case 'admin-tag':
                if (lose && !lost) {
                  lost = true;
                  throw Error('lost response');
                }
                connected = true;
                data = { itemId: c.itemId, uid: c.proof.uid, status: 'AVAILABLE' };
                break;
              case 'admin-logout':
                status = 204;
                break;
            }
            return { version: 2, requestId: message.requestId, status, data };
          },
        },
      });
    },
    { lose, many },
  );
  await page.goto('/kiosk-app.html');
  for (let i = 0; i < 5; i++) await page.locator('.kiosk-brand-button').click();
}
async function login(page: Page) {
  await page.getByLabel('관리자 번호').fill('000');
  await page.getByLabel('비밀번호', { exact: true }).fill('test-admin-password');
  await page.getByRole('button', { name: '관리자 로그인', exact: true }).click();
  await expect(page.getByRole('heading', { name: '시스템 관리', exact: true })).toBeVisible();
  await page.screenshot({ path: 'test-results/refined-eco/KA-02-1920.png' });
  await page.getByRole('link', { name: '태그 등록', exact: true }).click();
  await page.getByRole('button', { name: '전체', exact: true }).click();
}

test('C02 all kiosk administrator design states expose only device and tag tools', async ({
  page,
}) => {
  const shot = async (id: string) => {
    await fitsViewport(page, id);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(
      true,
    );
    await page.screenshot({ path: `test-results/uat-round-01/after/${id}.png`, fullPage: true });
  };
  await host(page, true);
  const widths = await page
    .locator('.ka-auth form input')
    .evaluateAll((nodes) => nodes.map((n) => n.getBoundingClientRect().width));
  expect(Math.abs(widths[0] - widths[1])).toBeLessThanOrEqual(1);
  await shot('KA-01');
  await page.getByLabel('관리자 번호').fill('000');
  await page.getByLabel('비밀번호', { exact: true }).fill('test-admin-password');
  await page.getByRole('button', { name: '관리자 로그인', exact: true }).click();
  await expect(page.getByRole('heading', { name: '시스템 관리', exact: true })).toBeVisible();
  await shot('KA-02');
  await page.getByRole('button', { name: '연결 확인', exact: true }).click();
  await shot('KA-03');
  await page.getByRole('button', { name: '인식 테스트', exact: true }).click();
  await page.evaluate(() => (window as any).adminScan());
  await expect(page.getByText('태그 인식 완료', { exact: true })).toBeVisible();
  await shot('KA-04');
  await page.getByRole('link', { name: '태그 등록', exact: true }).click();
  await page.getByRole('button', { name: /새 우산/ }).click();
  await expect(page.getByRole('button', { name: 'NFC 태그 등록', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: '이용 화면으로', exact: true })).toBeInViewport();
  await shot('KA-05');
  for (const width of [1366, 1280, 800]) {
    await page.setViewportSize({ width, height: width === 800 ? 1280 : 768 });
    await shot(`KA-05-${width}`);
  }
  await page.setViewportSize({ width: 1920, height: 1080 });
  expect(await page.getByRole('button', { name: /물품.*(등록|수정|삭제)/ }).count()).toBe(0);
  await page.getByRole('button', { name: 'NFC 태그 등록', exact: true }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await shot('KA-06');
  await page.evaluate(() => (window as any).adminScan());
  await expect(page.getByRole('button', { name: '태그 연결 확정' })).toBeEnabled();
  await shot('KA-07');
  await page.getByRole('button', { name: '태그 연결 확정' }).click();
  await expect(
    page.getByText('결과가 확인될 때까지 다른 작업을 진행할 수 없습니다.'),
  ).toBeVisible();
  await shot('KA-09');
  await page.getByRole('button', { name: '연결 결과 다시 확인' }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.getByText('태그 연결을 완료했습니다.')).toBeVisible();
  await expect(page.getByText('물품을 조회하고 있습니다…')).toHaveCount(0);
  await expect(page.locator('.aw-detail')).toContainText('AABBCCDD');
  await shot('KA-08');
  expect(
    await page.evaluate(() =>
      (window as any).adminCalls.some((c: any) => /users|rentals|accounts/.test(c.path || '')),
    ),
  ).toBe(false);
});
test('embedded admin controls and pending badge remain readable in the Refined Eco theme', async ({
  page,
}) => {
  await host(page);
  await login(page);
  await expect(page.getByRole('button', { name: /새 우산/ })).toBeVisible();
  const contrast = async (selector: string) =>
    page
      .locator(selector)
      .first()
      .evaluate((el) => {
        const style = getComputedStyle(el);
        const luminance = (color: string) => {
          const rgb = color
            .match(/[\d.]+/g)!
            .slice(0, 3)
            .map(Number)
            .map((n) => {
              const v = n / 255;
              return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
            });
          return rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722;
        };
        const a = luminance(style.color),
          b = luminance(style.backgroundColor);
        return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
      });
  expect(await contrast('.aw-search input')).toBeGreaterThanOrEqual(4.5);
  await page.getByRole('button', { name: /새 우산/ }).click();
  await expect(page.getByLabel('물품 상세', { exact: true })).toBeVisible();
  expect(await contrast('.aw-detail .aw-badge')).toBeGreaterThanOrEqual(4.5);
  await page.getByRole('button', { name: 'NFC 태그 등록', exact: true }).click();
  await expect(page.getByRole('dialog', { name: '새 우산 · 태그 등록' })).toBeVisible();
});

test('kiosk authenticates separately and only physical scan enables tag connection', async ({
  page,
}) => {
  await host(page);
  await expect(page.getByRole('button', { name: /대여하기/ })).toHaveCount(0);
  await page.getByLabel('관리자 번호').fill('000');
  await page.getByLabel('비밀번호', { exact: true }).fill('wrong');
  await page.getByRole('button', { name: '관리자 로그인' }).click();
  await expect(page.getByRole('alert')).toContainText('일치하지');
  await expect(page.getByLabel('비밀번호', { exact: true })).toHaveValue('wrong');
  await login(page);
  await expect(page.getByRole('button', { name: /대여 중 우산/ })).toBeVisible();
  await page.getByRole('button', { name: /새 우산/ }).click();
  await page.getByRole('button', { name: 'NFC 태그 등록', exact: true }).click();
  await expect(page.getByRole('button', { name: '태그 연결 확정' })).toBeDisabled();
  await expect(page.getByLabel('NFC 태그 UID')).toHaveCount(0);
  await page.evaluate(() => (window as any).adminScan());
  await expect(page.getByText('새 태그: AABBCCDD')).toBeVisible();
  await page.screenshot({ path: 'test-results/kiosk-admin-tags.png', fullPage: true });
  await page.getByRole('button', { name: '태그 연결 확정' }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await page.getByRole('button', { name: '이용 화면으로' }).click();
  await expect(page.getByRole('button', { name: /대여하기/ })).toBeVisible();
  const calls = await page.evaluate(() => (window as any).adminCalls);
  const write = calls.find((c: any) => c.action === 'admin-tag');
  expect(write.adminRef).toBe('opaque-admin');
  expect(write.proof.uid).toBe('AABBCCDD');
  expect(calls.filter((c: any) => c.action === 'admin-logout')).toHaveLength(1);
});
test('unknown tag reply keeps exact operation and proof and blocks leaving admin mode', async ({
  page,
}) => {
  await host(page, true);
  await login(page);
  await page.getByRole('button', { name: /새 우산/ }).click();
  await page.getByRole('button', { name: 'NFC 태그 등록', exact: true }).click();
  await page.evaluate(() => (window as any).adminScan());
  await page.getByRole('button', { name: '태그 연결 확정' }).click();
  await expect(
    page.getByText('결과가 확인될 때까지 다른 작업을 진행할 수 없습니다.'),
  ).toBeVisible();
  await expect(page.getByRole('dialog').getByRole('button', { name: '닫기' })).toBeDisabled();
  await page.getByRole('button', { name: '연결 결과 다시 확인' }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  const writes = await page.evaluate(() =>
    (window as any).adminCalls.filter((c: any) => c.action === 'admin-tag'),
  );
  expect(writes).toHaveLength(2);
  expect(writes[0]).toEqual(writes[1]);
});
test('inactivity leaves admin mode and logs out without affecting customer flow', async ({
  page,
}) => {
  await page.clock.install();
  await host(page);
  await login(page);
  await page.clock.fastForward(301000);
  await expect(page.getByRole('button', { name: /대여하기/ })).toBeVisible();
  expect(
    await page.evaluate(() =>
      (window as any).adminCalls.some((c: any) => c.action === 'admin-logout'),
    ),
  ).toBe(true);
});

test('system reader test reports a scan without issuing a transaction or tag write', async ({
  page,
}) => {
  await host(page);
  await page.getByLabel('관리자 번호').fill('000');
  await page.getByLabel('비밀번호', { exact: true }).fill('test-admin-password');
  await page.getByRole('button', { name: '관리자 로그인', exact: true }).click();
  await expect(page.getByRole('heading', { name: '시스템 관리', exact: true })).toBeVisible();
  await page.getByRole('button', { name: '인식 테스트', exact: true }).click();
  await page.evaluate(() => (window as any).adminScan());
  await expect(page.getByText('태그 인식 완료', { exact: true })).toBeVisible();
  expect(
    await page.evaluate(() =>
      (window as any).adminCalls.filter((c: any) =>
        ['rent', 'return', 'admin-tag'].includes(c.action),
      ),
    ),
  ).toEqual([]);
  await page.getByRole('button', { name: '이용 화면으로', exact: true }).click();
  await expect(page.getByRole('button', { name: /대여하기/ })).toBeVisible();
});

test('F07 system cards remain readable at narrow portrait and reference sizes', async ({
  page,
}) => {
  await host(page);
  await page.getByLabel('관리자 번호').fill('000');
  await page.getByLabel('비밀번호', { exact: true }).fill('test-admin-password');
  await page.getByRole('button', { name: '관리자 로그인', exact: true }).click();
  await expect(page.getByRole('heading', { name: '시스템 관리' })).toBeVisible();
  for (const [width, height] of [
    [1920, 1080],
    [1366, 768],
    [1280, 720],
    [800, 1280],
  ]) {
    await page.setViewportSize({ width, height });
    await expect(page.getByRole('button', { name: '인식 테스트', exact: true })).toBeVisible();
    const headings = await page.locator('.eco-system h2').evaluateAll((nodes) =>
      nodes.map((e) => ({
        height: e.getBoundingClientRect().height,
        font: parseFloat(getComputedStyle(e).fontSize),
      })),
    );
    expect(headings.every((h) => h.height < h.font * 2)).toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(
      true,
    );
    await page.screenshot({
      path: `test-results/compliance-fixes/after/F07-system-${width}.png`,
      fullPage: true,
    });
  }
  await page.getByRole('button', { name: '인식 테스트', exact: true }).click();
  await expect(page.getByText('태그를 리더기에 가까이 대주세요.')).toBeVisible();
  await page.screenshot({
    path: 'test-results/compliance-fixes/after/F07-reader-testing-800.png',
    fullPage: true,
  });
  await page.getByRole('button', { name: '테스트 취소' }).click();
});

for (const size of [
  { width: 1920, height: 1080 },
  { width: 1366, height: 768 },
  { width: 1280, height: 720 },
  { width: 800, height: 1280 },
]) {
  test(`UAT admin 20 items and dialogs fit ${size.width}x${size.height}`, async ({ page }) => {
    const count = size.height < 900 ? 2 : 4,
      pages = 20 / count;
    await host(page, true, true);
    await page.setViewportSize(size);
    await fitsViewport(page, 'admin authentication');
    await page.getByLabel('관리자 번호').fill('000');
    await page.getByLabel('비밀번호', { exact: true }).fill('test-admin-password');
    await page.getByRole('button', { name: '관리자 로그인', exact: true }).click();
    await expect(page.getByRole('heading', { name: '시스템 관리', exact: true })).toBeVisible();
    await fitsViewport(page, 'system');
    await page.getByRole('button', { name: '인식 테스트', exact: true }).click();
    await page.evaluate(() => (window as any).adminScan());
    await fitsViewport(page, 'reader result');
    await page.getByRole('link', { name: '태그 등록', exact: true }).click();
    await expect(page.locator('.ka-tag-list > button')).toHaveCount(count);
    await fitsViewport(page, '20 items page 1');
    for (let i = 1; i < pages; i++) {
      await page.getByRole('button', { name: '다음', exact: true }).click();
      await expect(page.locator('.aw-pagination')).toContainText(`${i + 1} / ${pages}`);
      await expect(page.locator('.ka-tag-list > button')).toHaveCount(count);
      await fitsViewport(page, 'page ' + (i + 1));
    }
    await expect(page.getByRole('button', { name: '다음', exact: true })).toBeDisabled();
    await page.getByLabel('물품 검색', { exact: true }).fill('시험 물품 1');
    await expect(page.locator('.aw-pagination')).toContainText(`1 / ${Math.ceil(11 / count)}`);
    await page.locator('.ka-tag-list > button').first().click();
    await expect(page.getByRole('button', { name: 'NFC 태그 등록', exact: true })).toBeVisible();
    await fitsViewport(page, 'detail');
    await page.screenshot({ path: `test-results/uat-round-01/after/KA-many-${size.width}.png` });
    await page.getByRole('button', { name: 'NFC 태그 등록', exact: true }).click();
    await fitsViewport(page, 'tag waiting');
    await page.evaluate(() => (window as any).adminScan());
    await page.getByRole('button', { name: '태그 연결 확정', exact: true }).click();
    await expect(
      page.getByText('결과가 확인될 때까지 다른 작업을 진행할 수 없습니다.'),
    ).toBeVisible();
    await fitsViewport(page, 'unknown response and reauthentication');
    await page.screenshot({ path: `test-results/uat-round-01/after/KA-pending-${size.width}.png` });
  });
}
