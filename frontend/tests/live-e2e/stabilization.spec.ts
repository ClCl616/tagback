import { test, expect } from '@playwright/test';
import { execFileSync } from 'node:child_process';
import { randomUUID, createHash } from 'node:crypto';
test('isolated real API: administrator item image lifecycle and seeded mobile code', async ({
  page,
  context,
}) => {
  const container = process.env.TAGBACK_TEST_CONTAINER;
  if (!container?.startsWith('tagback-stabilization-'))
    throw Error('Requires dedicated stabilization database');
  const sql = (s: string) =>
    execFileSync(
      'docker',
      [
        'exec',
        container,
        'psql',
        '-U',
        'postgres',
        '-d',
        'tagback_stabilization_test',
        '-t',
        '-A',
        '-v',
        'ON_ERROR_STOP=1',
        '-c',
        s,
      ],
      { encoding: 'utf8' },
    ).trim();
  expect(sql('select current_database()')).toBe('tagback_stabilization_test');
  sql("insert into item_types(name) values ('실연동 시험 종류')");
  await page.goto('/admin/login');
  await page.getByLabel('관리자 번호').fill('000');
  await page.getByLabel('관리자 비밀번호', { exact: true }).fill('Stabilization-only-2026!');
  await page.getByRole('button', { name: '관리자 로그인', exact: true }).click();
  await expect(page.locator('.aw-shell')).toBeVisible();
  await page.goto('/admin/items');
  await page.getByRole('button', { name: '물품 등록', exact: true }).click();
  await page.getByLabel('물품명', { exact: true }).fill('실연동 시험 우산');
  await page.getByLabel('물품 종류', { exact: true }).selectOption({ label: '실연동 시험 종류' });
  const png = Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aN1sAAAAASUVORK5CYII=',
    'base64',
  );
  await page
    .locator('input[type=file]')
    .setInputFiles({ name: 'sample.png', mimeType: 'image/png', buffer: png });
  await page.getByRole('button', { name: '등록하기', exact: true }).click();
  await expect(
    page.getByRole('button', { name: '실연동 시험 우산 상세 보기', exact: true }),
  ).toBeVisible();
  expect(sql('select count(*) from items')).toBe('1');
  await page.getByRole('button', { name: '실연동 시험 우산 상세 보기', exact: true }).click();
  await expect(page.locator('.aw-detail img').first()).toBeVisible();
  expect(
    await page
      .locator('.aw-detail img')
      .first()
      .evaluate((n: HTMLImageElement) => n.complete && n.naturalWidth > 0),
  ).toBe(true);
  await page.screenshot({
    path: 'test-results/stabilization/after/live-item-image.png',
    fullPage: true,
  });
  await page.getByRole('button', { name: '물품 정보 수정', exact: true }).click();
  await page.getByLabel('물품명', { exact: true }).fill('실연동 수정 우산');
  await page.getByRole('button', { name: '변경사항 저장', exact: true }).click();
  await expect(
    page.getByRole('button', { name: '실연동 수정 우산 상세 보기', exact: true }),
  ).toBeVisible();
  expect(sql('select item_name from items')).toBe('실연동 수정 우산');
  const id = sql('select item_id from items');
  const denied = await context.request.post('/api/v1/kiosk/admin/login', {
    data: { adminNumber: '000', password: 'Stabilization-only-2026!' },
  });
  expect(denied.ok()).toBe(true);
  const { token } = await denied.json();
  expect(
    (
      await context.request.get('/api/v1/admin/users', {
        headers: { Authorization: `Bearer ${token}` },
      })
    ).status(),
  ).toBe(403);
  expect(
    (
      await context.request.get('/api/v1/admin/items', {
        headers: { Authorization: `Bearer ${token}` },
      })
    ).status(),
  ).toBe(200);
  // Only synthetic identities in this newly-created test database; no OAuth claim.
  const browser = randomUUID(),
    session = randomUUID(),
    secret = randomUUID(),
    hash = createHash('sha256').update(secret).digest('hex');
  const user = sql(
    "insert into users(kakao_user_id,name,occupation,role) values (900000001,'시험 이용자','학생','USER') returning user_id",
  ).split('\n')[0];
  sql(
    `insert into browser_registrations(browser_registration_id,user_id,registration_token_hash,expires_at,last_used_at,created_at) values ('${browser}',${user},'${randomUUID()}',now()+interval '8 hours',now(),now()); insert into login_sessions(login_session_id,user_id,browser_registration_id,session_token_hash,last_activity_at,idle_expires_at,absolute_expires_at,created_at) values ('${session}',${user},'${browser}','${hash}',now(),now()+interval '30 minutes',now()+interval '8 hours',now())`,
  );
  const mobile = await context
    .browser()!
    .newContext({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
      ignoreHTTPSErrors: true,
      userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) Mobile/15E148',
    });
  try {
    await mobile.addCookies([
      {
        name: '__Host-tagback-session',
        value: secret,
        domain: 'localhost',
        path: '/',
        secure: true,
        httpOnly: true,
        sameSite: 'Lax',
      },
    ]);
    const p = await mobile.newPage();
    await p.goto('https://localhost:5186/mobile/code');
    await expect(p.locator('.code-number')).toHaveText(/\d{6}/);
    await p.reload();
    await expect(p.locator('.code-number')).toHaveText(/\d{6}/);
    await p.screenshot({ path: 'test-results/stabilization/after/live-code.png' });
  } finally {
    await mobile.close();
  }
  expect((await context.request.delete(`/api/v1/items/${id}`)).status()).toBe(204);
  expect(sql('select count(*) from items')).toBe('0');
});
