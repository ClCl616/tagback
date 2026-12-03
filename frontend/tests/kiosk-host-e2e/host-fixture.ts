import { type Page } from '@playwright/test';
export async function installHost(page: Page, platform: 'windows' | 'android', loseReply = false) {
  await page.addInitScript(
    ({ platform, loseReply }) => {
      const calls: any[] = [];
      let listener: ((read: any) => void) | undefined;
      let lost = false;
      Object.assign(window, {
        fixtureCalls: calls,
        fixtureScan: () =>
          listener?.({
            uid: '04A23B1C5D6E80',
            proof: {
              bridgeId: 'fixture',
              uid: '04A23B1C5D6E80',
              issuedAt: Date.now(),
              nonce: crypto.randomUUID(),
              signature: 'a'.repeat(64),
            },
          }),
        tagbackKioskHost: {
          version: 2,
          platform,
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
            calls.push(message);
            const command = message.command;
            let data: any = {};
            switch (command.action) {
              case 'verify':
                data = {
                  grantHandle: 'native-grant-handle',
                  maskedPhoneNumber: '010****5678',
                  expiresAt: new Date(Date.now() + 180000).toISOString(),
                };
                break;
              case 'catalog':
                data = { itemTypes: [{ itemTypeId: '1', itemTypeName: '공용 우산' }] };
                break;
              case 'scan':
                data = {
                  tag: { uid: command.uid, status: 'ACTIVE' },
                  item: {
                    itemId: 5,
                    itemTypeId: '1',
                    name: '공용 우산 05',
                    itemTypeName: '공용 우산',
                    status: 'AVAILABLE',
                    rentable: true,
                  },
                };
                break;
              case 'return-scan':
                data = {
                  scanTicketId: '6fa7b810-77bd-4f49-8cf9-e9bd457f1101',
                  rentalId: '9',
                  itemId: '5',
                  itemName: '공용 우산 05',
                  itemTypeId: '1',
                  itemTypeName: '공용 우산',
                };
                break;
              case 'rent':
                if (loseReply && !lost) {
                  lost = true;
                  throw new Error('fixture lost reply');
                }
                data = {
                  rentalId: '9',
                  itemId: '5',
                  itemTypeId: '1',
                  rentalStatus: 'RENTED',
                  itemStatus: 'RENTED',
                  rentedAt: '2026-11-13T00:00:00Z',
                  dueAt: '2026-11-16T00:00:00Z',
                };
                break;
              case 'return':
                data = {
                  rentalId: '9',
                  itemId: '5',
                  rentalStatus: 'RETURNED',
                  itemStatus: command.condition === 'DAMAGED' ? 'INSPECTION' : 'AVAILABLE',
                  condition: command.condition,
                  rentedAt: '2026-11-13T00:00:00Z',
                  dueAt: '2026-11-16T00:00:00Z',
                  returnedAt: '2026-11-13T01:00:00Z',
                };
                break;
            }
            return { version: 2, requestId: message.requestId, status: 200, data };
          },
        },
      });
    },
    { platform, loseReply },
  );
}
