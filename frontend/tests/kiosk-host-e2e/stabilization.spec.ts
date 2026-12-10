import { fitsViewport } from './viewport-check';
import { test, expect, type Page } from '@playwright/test';
import { installHost } from './host-fixture';
test.use({ viewport: { width: 1920, height: 1080 } });
const shot = async (page: Page, id: string) => {
  await fitsViewport(page, id);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(
    true,
  );
  await page.screenshot({ path: `test-results/uat-round-01/after/${id}.png`, fullPage: true });
};
test('KS complete transaction design states', async ({ page }) => {
  await installHost(page, 'windows');
  await page.goto('/kiosk-app.html');
  await expect(page.getByRole('button', { name: '대여하기', exact: true })).toBeEnabled();
  await shot(page, 'KS-01');
  // Delay only the fixture verification to capture its actual processing state.
  await page.evaluate(() => {
    const host = (window as any).tagbackKioskHost;
    const original = host.request;
    host.request = async (m: any) => {
      if (m.command.action === 'verify') await new Promise((r) => setTimeout(r, 1200));
      return original(m);
    };
  });
  await page.getByRole('button', { name: '대여하기', exact: true }).click();
  await shot(page, 'KS-02');
  await page.getByLabel('이용 코드', { exact: true }).fill('123456');
  await page.getByRole('button', { name: '확인', exact: true }).click();
  await shot(page, 'KS-03');
  await expect(page.locator('.kw-reader-illustration')).toBeVisible();
  await shot(page, 'KS-04');
  await page.evaluate(() => (window as any).fixtureScan());
  await expect(page.getByRole('button', { name: '대여 확정', exact: true })).toBeVisible();
  await shot(page, 'KS-05');
  await shot(page, 'KS-06');
  await page.getByRole('button', { name: '대여 확정', exact: true }).click();
  await expect(page.getByRole('heading', { name: '대여가 완료되었습니다' })).toBeVisible();
  await shot(page, 'KS-07');
  await page.getByRole('button', { name: '처음으로', exact: true }).click();
  await page.getByRole('button', { name: '반납하기', exact: true }).click();
  await expect(page.locator('.kw-reader-illustration')).toBeVisible();
  await shot(page, 'KS-08');
  await page.evaluate(() => (window as any).fixtureScan());
  await expect(page.getByRole('button', { name: /손상이 있어요/ })).toBeVisible();
  await shot(page, 'KS-09');
  await page.getByRole('button', { name: /손상이 있어요/ }).click();
  await shot(page, 'KS-10');
  await page.getByRole('button', { name: '선택한 상태로 계속' }).click();
  await page.getByLabel('이용 코드', { exact: true }).fill('123456');
  await page.getByRole('button', { name: '확인', exact: true }).click();
  await expect(page.getByRole('button', { name: '반납 확정', exact: true })).toBeVisible();
  await shot(page, 'KS-11');
  await page.getByRole('button', { name: '반납 확정', exact: true }).click();
  await expect(
    page.getByRole('heading', { name: '반납 · 점검 접수가 완료되었습니다' }),
  ).toBeVisible();
  await shot(page, 'KS-12');
  await page.getByRole('button', { name: '처음으로', exact: true }).click();
  await page.getByRole('button', { name: '대여하기', exact: true }).click();
  await page.getByRole('button', { name: '이용 취소', exact: true }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await shot(page, 'KS-15');
  await page.getByRole('button', { name: '종료하고 처음으로', exact: true }).click();
  await expect(page.getByRole('button', { name: '대여하기', exact: true })).toBeVisible();
});
test('KS server and NFC error states', async ({ page }) => {
  await installHost(page, 'windows');
  await page.goto('/kiosk-app.html');
  await expect(page.getByRole('button', { name: '대여하기', exact: true })).toBeEnabled();
  await page.evaluate(() => {
    const host = (window as any).tagbackKioskHost,
      original = host.request;
    host.request = async (m: any) =>
      m.command.action === 'scan'
        ? {
            version: 2,
            requestId: m.requestId,
            status: 404,
            data: { error: { code: 'TAG_NOT_FOUND', message: '등록되지 않은 태그입니다.' } },
          }
        : original(m);
  });
  await page.getByRole('button', { name: '대여하기', exact: true }).click();
  await page.getByLabel('이용 코드', { exact: true }).fill('123456');
  await page.getByRole('button', { name: '확인', exact: true }).click();
  await expect(page.locator('.kw-reader-illustration')).toBeVisible();
  await page.evaluate(() => (window as any).fixtureScan());
  await expect(page.getByRole('alert').first()).toBeVisible();
  await shot(page, 'KS-13');
  await page.goto('/kiosk-app.html');
  await page.evaluate(() => {
    const host = (window as any).tagbackKioskHost;
    host.request = async () => {
      throw Error('fixture server offline');
    };
  });
  await page.getByRole('button', { name: '대여하기', exact: true }).click();
  await page.getByLabel('이용 코드', { exact: true }).fill('123456');
  await page.getByRole('button', { name: '확인', exact: true }).click();
  await expect(page.getByRole('alert').first()).toBeVisible();
  await shot(page, 'KS-14');
});
