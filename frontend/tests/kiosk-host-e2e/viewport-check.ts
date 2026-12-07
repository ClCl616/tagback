import { expect, type Page } from '@playwright/test';
export async function fitsViewport(page: Page, stage: string) {
  await expect
    .poll(
      async () =>
        page.evaluate(() => {
          const scope = document.querySelector('dialog[open]') || document.body;
          const nodes = [scope, ...scope.querySelectorAll('*')];
          return nodes
            .filter((n) => {
              const r = n.getBoundingClientRect(),
                s = getComputedStyle(n);
              // Existing logo crops transparent asset margins; welcome title is screen-reader-only.
              if (n.closest('.eco-brand, .welcome-heading')) return false;
              return (
                r.width > 0 &&
                r.height > 0 &&
                s.display !== 'inline' &&
                s.visibility !== 'hidden' &&
                (n.scrollHeight > n.clientHeight + 2 || n.scrollWidth > n.clientWidth + 2) &&
                !['svg', 'path', 'img'].includes(n.tagName.toLowerCase())
              );
            })
            .map(
              (n) =>
                `${n.tagName}.${n.className}: ${n.scrollHeight}/${n.clientHeight} ${n.scrollWidth}/${n.clientWidth}`,
            );
        }),
      { message: stage, timeout: 2000 },
    )
    .toEqual([]);
  const outside = await page
    .locator('button:visible, input:visible, dialog[open]')
    .evaluateAll((nodes) =>
      nodes
        .filter((n) => {
          if (document.querySelector('dialog[open]') && !n.closest('dialog[open]')) return false;
          const r = n.getBoundingClientRect();
          return (
            r.top < -1 || r.left < -1 || r.bottom > innerHeight + 1 || r.right > innerWidth + 1
          );
        })
        .map((n) => n.textContent || n.getAttribute('aria-label')),
    );
  expect(outside, stage + ': controls in viewport').toEqual([]);
}
