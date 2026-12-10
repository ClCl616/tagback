import { type Page } from '@playwright/test';
export async function server(page: Page) {
  const state = {
    role: 'ADMIN',
    userId: '1',
    signedIn: true,
    creates: 0,
    attaches: 0,
    deletes: 0,
    statusWrites: 0,
    failTag: false,
    loseCreate: false,
    loseStatus: false,
    failRefresh: false,
    loseTag: false,
  };
  const items = [
    {
      itemId: '101',
      itemName: '공학용 계산기',
      itemTypeId: '1',
      itemTypeName: '공용 물품',
      status: 'AVAILABLE',
    },
    {
      itemId: '102',
      itemName: '우산',
      itemTypeId: '1',
      itemTypeName: '공용 물품',
      status: 'TAG_PENDING',
    },
    {
      itemId: '103',
      itemName: '보조배터리',
      itemTypeId: '1',
      itemTypeName: '공용 물품',
      status: 'RENTED',
    },
    {
      itemId: '104',
      itemName: '긴 이름의 점검용 물품입니다'.repeat(3),
      itemTypeId: '1',
      itemTypeName: '공용 물품',
      status: 'INSPECTION',
    },
  ];
  const tags: Record<string, string> = { '101': '04A210BC', '103': '04A210BE', '104': '04A210BF' };
  const rentals = [
    {
      rentalId: '301',
      userId: '2',
      userName: '김민준',
      itemId: '103',
      itemName: '보조배터리',
      rentalStatus: 'RENTED',
      rentedAt: '2026-11-05T03:00:00Z',
      dueAt: '2026-11-08T03:00:00Z',
      returnedAt: null,
      overdue: false,
    },
    {
      rentalId: '302',
      userId: '3',
      userName: '김민준',
      itemId: '101',
      itemName: '공학용 계산기',
      rentalStatus: 'OVERDUE',
      rentedAt: '2026-11-01T03:00:00Z',
      dueAt: '2026-11-04T03:00:00Z',
      returnedAt: null,
      overdue: true,
    },
    {
      rentalId: '299',
      userId: '2',
      userName: '김민준',
      itemId: '102',
      itemName: '우산',
      rentalStatus: 'RETURNED',
      rentedAt: '2026-10-28T03:00:00Z',
      dueAt: '2026-10-29T03:00:00Z',
      returnedAt: '2026-10-30T03:00:00Z',
      overdue: true,
    },
  ];
  const users = [
    { userId: '2', name: '김민준', occupation: '학생', role: 'USER' },
    { userId: '3', name: '김민준', occupation: '직장인', role: 'USER' },
  ];
  await page.route('**/api/**', async (route) => {
    const req = route.request(),
      url = new URL(req.url()),
      path = url.pathname,
      method = req.method();
    const ok = (json: unknown, status = 200) => route.fulfill({ status, json });
    const fail = (status: number, code: string, message: string) =>
      ok({ error: { code, message } }, status);
    const session = () => ({
      sessionId: state.userId,
      channel: 'WEB',
      adminNumber: '000',
      name: '대표 관리자',
      mustChangePassword: false,
      expiresAt: '2030-01-01T00:00:00Z',
    });
    if (path === '/api/v1/admin/auth/session')
      return !state.signedIn
        ? fail(401, 'SESSION_EXPIRED', '로그인이 필요합니다.')
        : state.role !== 'ADMIN'
          ? fail(403, 'FORBIDDEN', '관리자 권한이 필요합니다.')
          : ok(session());
    if (path === '/api/v1/admin/auth/login') {
      state.signedIn = true;
      return ok(session());
    }
    if (path.endsWith('/auth/browser-registration')) return ok({ registered: false });
    if (path.endsWith('/auth/logout')) {
      state.signedIn = false;
      return route.fulfill({ status: 204 });
    }
    if (path.endsWith('/item-types'))
      return ok({ itemTypes: [{ itemTypeId: '1', itemTypeName: '공용 물품' }] });
    if (path === '/api/v1/items' && method === 'POST') {
      state.creates++;
      const body = req.postDataJSON();
      const item = {
        itemId: String(200 + state.creates),
        itemName: body.itemName,
        itemTypeId: body.itemTypeId,
        itemTypeName: '공용 물품',
        status: 'TAG_PENDING',
      };
      items.push(item);
      if (state.loseCreate) return route.abort();
      return ok(item, 201);
    }
    const tagMatch = path.match(/^\/api\/items\/(\d+)\/tag$/);
    if (tagMatch) {
      const id = tagMatch[1];
      if (method === 'POST') {
        state.attaches++;
        if (state.failTag) return fail(409, 'TAG_ALREADY_ASSIGNED', '이미 연결된 태그입니다.');
        tags[id] = req.postDataJSON().uid;
        const item = items.find((i) => i.itemId === id);
        if (item) item.status = 'AVAILABLE';
        if (state.loseTag) return route.abort();
      }
      return ok({ tag: tags[id] ? { itemId: Number(id), uid: tags[id], status: 'ACTIVE' } : null });
    }
    const itemMatch = path.match(/^\/api\/v1\/items\/(\d+)(\/status)?$/);
    if (itemMatch) {
      const item = items.find((i) => i.itemId === itemMatch[1]);
      if (!item) return fail(404, 'ITEM_NOT_FOUND', '물품을 찾을 수 없습니다.');
      if (method === 'PATCH') {
        const body = req.postDataJSON();
        if (itemMatch[2]) {
          state.statusWrites++;
          item.status = body.status;
          if (state.loseStatus) return route.abort();
        } else {
          item.itemName = body.itemName;
          item.itemTypeId = body.itemTypeId;
        }
      }
      if (method === 'DELETE') {
        state.deletes++;
        items.splice(items.indexOf(item), 1);
        return route.fulfill({ status: 204 });
      }
      return ok(item);
    }
    if (
      [
        '/api/v1/items',
        '/api/v1/admin/items',
        '/api/v1/admin/users',
        '/api/v1/admin/rentals',
      ].includes(path)
    ) {
      if (state.failRefresh) return fail(503, 'UNAVAILABLE', '연결 실패');
      const key = path.split('/').at(-1)!;
      let rows = key === 'items' ? items : key === 'users' ? users : rentals;
      if (path === '/api/v1/admin/items')
        rows = items.filter((i) => {
          const q = (url.searchParams.get('keyword') || '').toLowerCase();
          return (
            (i.itemName + ' ' + i.itemTypeName + ' ' + (tags[i.itemId] || ''))
              .toLowerCase()
              .includes(q) &&
            (!url.searchParams.get('status') || i.status === url.searchParams.get('status')) &&
            (!url.searchParams.get('itemTypeId') ||
              i.itemTypeId === url.searchParams.get('itemTypeId'))
          );
        });
      const index = Number(url.searchParams.get('page') || 0);
      return ok({
        [key]: rows.slice(index * 100, index * 100 + 100),
        page: index,
        size: 100,
        totalElements: rows.length,
        totalPages: Math.ceil(rows.length / 100),
      });
    }
    return fail(404, 'NOT_FOUND', path);
  });
  return state;
}
