import { test, expect } from '@playwright/test';
import { installHost } from './host-fixture';
test.use({ viewport: { width: 1920, height: 1080 } });
test('Windows host bundle renders supplied assets and preserves rent and return confirmation', async ({
  page,
}) => {
  await installHost(page, 'windows');
  await page.goto('/kiosk-app.html');
  await expect(page.getByRole('button', { name: '대여하기', exact: true })).toBeEnabled();
  await page.screenshot({ path: 'test-results/refined-eco/KS-01-1920.png' });
  await page.getByRole('button', { name: '대여하기', exact: true }).click();
  await page.screenshot({ path: 'test-results/refined-eco/KS-02-1920.png' });
  await page.getByLabel('이용 코드', { exact: true }).fill('123456');
  await page.getByRole('button', { name: '확인', exact: true }).click();
  await expect(page.locator('.kw-reader-illustration')).toBeVisible();
  await page.screenshot({ path: 'test-results/refined-eco/KS-04-1920.png' });
  await page.evaluate(() => (window as any).fixtureScan());
  await expect(page.getByRole('button', { name: '대여 확정', exact: true })).toBeVisible();
  await page.screenshot({ path: 'test-results/refined-eco/KS-06-1920.png' });
  expect(
    await page.evaluate(
      () => (window as any).fixtureCalls.filter((r: any) => r.command.action === 'rent').length,
    ),
  ).toBe(0);
  await page.getByRole('button', { name: '대여 확정', exact: true }).click();
  await expect(page.getByRole('heading', { name: '대여가 완료되었습니다' })).toBeVisible();
  await page.screenshot({ path: 'test-results/refined-eco/KS-07-1920.png' });
});
