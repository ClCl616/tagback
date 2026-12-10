import { type Page } from '@playwright/test';
export async function fixture(page: Page, autoGuide = false) {
  if (!autoGuide)
    await page.addInitScript(() => sessionStorage.setItem('tagback.mobileGuide.seen', '1'));
  const state = {
    signedIn: true,
    userId: '12',
    name: '김민준',
    codes: 0,
    failItems: false,
    failCode: false,
    codeSeconds: 180,
  };
  const expires = () => new Date(Date.now() + 3600000).toISOString();
  const items = [
    {
      itemId: '1',
      itemTypeId: '1',
      itemName: '계산기 01',
      itemTypeName: '공학용 계산기',
      status: 'AVAILABLE',
    },
    {
      itemId: '2',
      itemTypeId: '1',
      itemName: '계산기 02',
      itemTypeName: '공학용 계산기',
      status: 'RENTED',
    },
    {
      itemId: '3',
      itemTypeId: '2',
      itemName: '우산 01',
      itemTypeName: '우산',
      status: 'AVAILABLE',
    },
    {
      itemId: '4',
      itemTypeId: '3',
      itemName: '배터리 01',
      itemTypeName: '보조배터리',
      status: 'REPAIR',
    },
  ];
  const rows = [
    {
      rentalId: '11',
      itemId: '2',
      itemName: '계산기 02',
      itemTypeName: '공학용 계산기',
      rentedAt: '2026-11-06T05:00:00Z',
      dueAt: '2026-11-09T05:00:00Z',
      returnedAt: null,
      overdue: false,
    },
    {
      rentalId: '12',
      itemId: '3',
      itemName: '우산 01',
      itemTypeName: '우산',
      rentedAt: '2026-10-30T05:00:00Z',
      dueAt: '2026-11-02T05:00:00Z',
      returnedAt: null,
      overdue: true,
    },
    {
      rentalId: '13',
      itemId: '1',
      itemName: '계산기 01',
      itemTypeName: '공학용 계산기',
      rentedAt: '2026-10-30T05:00:00Z',
      dueAt: '2026-11-02T05:00:00Z',
      returnedAt: '2026-11-01T05:00:00Z',
      overdue: false,
    },
  ];
  const paged = (name: string, data: unknown[]) => ({
    [name]: data,
    page: 0,
    size: 100,
    totalElements: data.length,
    totalPages: data.length ? 1 : 0,
  });
  await page.route('**/api/**', async (route) => {
    const url = new URL(route.request().url());
    const user = {
      userId: state.userId,
      name: state.name,
      occupation: '학생',
      role: 'USER',
      maskedPhoneNumber: '010-****-5678',
    };
    if (url.pathname.endsWith('/kakao/pending'))
      return route.fulfill({ json: { needsSignup: true, nickname: '김민준', next: '/mobile' } });
    if (url.pathname.endsWith('/kakao/start')) {
      const next = route.request().postDataJSON().next;
      await page.route('https://kauth.kakao.com/**', async (provider) => {
        // Complete the provider fixture after the old app document unloads;
        // a direct 302 races its pending session refresh and code issuance.
        if (new URL(provider.request().url()).pathname === '/fixture-ready') {
          state.signedIn = true;
          return provider.fulfill({ status: 204 });
        }
        await provider.fulfill({
          contentType: 'text/html',
          body: `<script>fetch('/fixture-ready').then(() => location.replace(${JSON.stringify('http://localhost:5175' + next)}))</script>`,
        });
      });
      return route.fulfill({
        json: { url: 'https://kauth.kakao.com/oauth/authorize?state=fixture' },
      });
    }
    if (url.pathname.endsWith('/logout')) {
      state.signedIn = false;
      return route.fulfill({ status: 204 });
    }
    if (url.pathname.includes('/auth/'))
      return state.signedIn
        ? route.fulfill({ json: { authenticated: true, user, sessionExpiresAt: expires() } })
        : route.fulfill({
            status: 401,
            json: { error: { code: 'SESSION_REQUIRED', message: '로그인 필요' } },
          });
    if (url.pathname.startsWith('/api/v1/catalog/item-types')) {
      if (state.failItems) return route.abort();
      const keyword = (url.searchParams.get('keyword') || '').toLowerCase();
      const kinds = [...new Set(items.map((i) => i.itemTypeId))]
        .map((id) => {
          const group = items.filter((i) => i.itemTypeId === id);
          return {
            itemTypeId: id,
            itemTypeName: group[0].itemTypeName,
            totalCount: group.length,
            availableCount: group.filter((i) => i.status === 'AVAILABLE').length,
          };
        })
        .filter((k) =>
          items.some(
            (i) =>
              i.itemTypeId === k.itemTypeId &&
              (i.itemName + ' ' + i.itemTypeName).toLowerCase().includes(keyword),
          ),
        );
      const id = url.pathname.split('/')[5];
      if (id) {
        const kind = kinds.find((k) => k.itemTypeId === id);
        return route.fulfill({
          status: kind ? 200 : 404,
          json: kind || { error: { code: 'ITEM_TYPE_NOT_FOUND' } },
        });
      }
      return route.fulfill({ json: paged('itemTypes', kinds) });
    }
    if (url.pathname.endsWith('/items'))
      return state.failItems
        ? route.abort()
        : route.fulfill({
            json: paged(
              'items',
              items.filter((i) =>
                (i.itemName + ' ' + i.itemTypeName).includes(url.searchParams.get('keyword') || ''),
              ),
            ),
          });
    if (url.pathname.endsWith('/rentals/me'))
      return route.fulfill({
        json: paged(
          'rentals',
          rows.filter((r) =>
            url.searchParams.get('scope') === 'HISTORY' ? r.returnedAt : !r.returnedAt,
          ),
        ),
      });
    if (url.pathname.endsWith('/rental-codes')) {
      if (route.request().method() === 'POST') state.codes++;
      return state.failCode
        ? route.abort()
        : route.fulfill({
            json: {
              code: state.userId === '12' ? '482193' : '679041',
              expiresAt: new Date(Date.now() + state.codeSeconds * 1000).toISOString(),
            },
          });
    }
    throw new Error(`Unexpected request ${url.pathname}`);
  });
  page.on('pageerror', (error) => {
    throw error;
  });
  return state;
}
