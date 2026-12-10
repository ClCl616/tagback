import { test, expect } from '@playwright/test';
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
test('UAT-12 isolated official API registers exactly 20 untagged units idempotently', async ({
  page,
  context,
  browser,
}) => {
  const container = process.env.TAGBACK_TEST_CONTAINER;
  if (!container?.startsWith('tagback-uat-round-01-'))
    throw Error('Dedicated UAT container required');
  const sql = (query: string) =>
    execFileSync(
      'docker',
      [
        'exec',
        container,
        'psql',
        '-U',
        'postgres',
        '-d',
        'tagback_uat_round_01_test',
        '-Atc',
        query,
      ],
      { encoding: 'utf8' },
    ).trim();
  expect(sql('select current_database()')).toBe('tagback_uat_round_01_test');
  const names = [
    '보조배터리',
    'HDMI 케이블',
    'USB-C 케이블',
    '멀티탭',
    '발표 리모컨',
    '우산',
    '웹캠',
    '삼각대',
    '노트북 거치대',
    'USB 허브',
    '마우스',
    '키보드',
    '충전기',
    '랜 케이블',
    '계산기',
    '줄자',
    '손전등',
    '스테이플러',
    '헤드셋',
    'DP 케이블',
  ];
  // There is no category-create API. Only the empty disposable DB gets taxonomy fixtures.
  for (const name of names)
    sql(`insert into item_types(name) values ('${name}') on conflict(name) do nothing`);
  await page.goto('/admin/login');
  await page.getByLabel('관리자 번호').fill('000');
  await page.getByLabel('관리자 비밀번호', { exact: true }).fill('Stabilization-only-2026!');
  await page.getByRole('button', { name: '관리자 로그인', exact: true }).click();
  await expect(page.locator('.aw-shell')).toBeVisible();
  const api = context.request;
  const types = (await (await api.get('/api/v1/item-types')).json()).itemTypes;
  const manifest: any[] = [];
  for (let pass = 0; pass < 2; pass++) {
    const existing = (await (await api.get('/api/v1/admin/items?page=0&size=100')).json()).items;
    for (let i = 0; i < names.length; i++) {
      const itemName = `[UAT01] ${String(i + 1).padStart(2, '0')} ${names[i]}`;
      let row = existing.find((r: any) => r.itemName === itemName);
      if (!row) {
        const response = await api.post('/api/v1/items', {
          headers: { Origin: 'https://localhost:5187' },
          data: {
            itemName,
            itemTypeId: types.find((t: any) => t.itemTypeName === names[i]).itemTypeId,
          },
        });
        expect(response.status()).toBe(201);
        row = await response.json();
      }
      expect(row.status).toBe('TAG_PENDING');
      if (pass === 0) manifest.push(row);
    }
    expect(sql('select count(*) from items')).toBe('20');
  }
  expect(
    sql("select count(*) from items where status <> 'TAG_PENDING' or image_id is not null"),
  ).toBe('0');
  expect(sql('select count(*) from nfc_tags')).toBe('0');
  expect(sql('select max(n) from (select count(*) n from items group by item_type_id) t')).toBe(
    '1',
  );
  writeFileSync('test-results/uat-round-01/test-items.json', JSON.stringify(manifest, null, 2));
  await page.goto('/admin/items');
  await expect(page.locator('.aw-table-wrap tbody tr:visible')).toHaveCount(20);
  await page.screenshot({
    path: 'test-results/uat-round-01/after/live-20-admin.png',
    fullPage: true,
  });
  const mobile = await browser.newContext({
    ignoreHTTPSErrors: true,
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) Mobile/15E148',
  });
  const p = await mobile.newPage();
  await p.goto('https://localhost:5187/mobile/items');
  await expect(p.getByRole('heading', { name: '등록된 물품이 없어요' })).toBeVisible();
  expect(
    (
      await (
        await mobile.request.get('https://localhost:5187/api/v1/catalog/items?page=0&size=100')
      ).json()
    ).totalElements,
  ).toBe(0);
  // TAG_PENDING is deliberately excluded from public stock; never fake tag readiness.
  expect(
    await page
      .locator('.aw-table-wrap img:visible')
      .evaluateAll(
        (nodes) =>
          nodes.length > 0 &&
          nodes.every(
            (n) => (n as HTMLImageElement).complete && (n as HTMLImageElement).naturalWidth > 0,
          ),
      ),
  ).toBe(true);
  await p.screenshot({
    path: 'test-results/uat-round-01/after/live-20-mobile.png',
    fullPage: true,
  });
  await mobile.close();
});
