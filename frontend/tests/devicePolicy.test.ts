import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  isMobileDevice,
  userDomainTarget,
  routeUserDomain,
  canonicalLoginUrl,
} from '../src/mobile/devicePolicy';
afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});
describe('UAT domain/device policy', () => {
  it('recognizes phones, Android tablets and desktop-UA iPad independently of viewport', () => {
    expect(isMobileDevice('iPhone', 0, false)).toBe(true);
    expect(isMobileDevice('Android', 1, false)).toBe(true);
    expect(isMobileDevice('Macintosh', 5, false)).toBe(true);
    expect(isMobileDevice('Windows NT', 0, false)).toBe(false);
    expect(isMobileDevice('Macintosh', 0, false)).toBe(false);
  });
  it('preserves user paths, query and no redirect loops', () => {
    expect(userDomainTarget(new URL('https://tagback.chiro1.cloud/mobile/items/2?q=x'), true)).toBe(
      'https://m.tagback.chiro1.cloud/mobile/items/2?q=x',
    );
    expect(
      userDomainTarget(new URL('https://m.tagback.chiro1.cloud/mobile/code'), true),
    ).toBeUndefined();
    expect(userDomainTarget(new URL('https://m.tagback.chiro1.cloud/mobile/code'), false)).toBe(
      'https://tagback.chiro1.cloud/mobile/items',
    );
    expect(
      userDomainTarget(new URL('https://tagback.chiro1.cloud/mobile/items'), false),
    ).toBeUndefined();
  });
  it.each([
    '/admin',
    '/api/v1/auth/kakao/callback?code=private',
    '/kiosk',
    '/mobile/login?oauth=failed',
    '/mobile/signup',
  ])('never changes protected path %s', (path) => {
    expect(userDomainTarget(new URL('https://tagback.chiro1.cloud' + path), true)).toBeUndefined();
  });
  it.each([200, 403, 500, 401])(
    'preserves session and failures; redirects only unauthenticated 401 (%s)',
    async (status) => {
      vi.stubEnv('VITE_USER_DOMAIN_ROUTING', 'enabled');
      vi.stubGlobal('navigator', { userAgent: 'iPhone', maxTouchPoints: 5 });
      vi.stubGlobal('matchMedia', () => ({ matches: true }));
      const replace = vi.fn();
      vi.stubGlobal('location', { href: 'https://tagback.chiro1.cloud/', replace });
      vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: status === 200, status }));
      expect(await routeUserDomain()).toBe(status === 401);
      expect(replace).toHaveBeenCalledTimes(status === 401 ? 1 : 0);
    },
  );
  it('moves new OAuth attempts from legacy apex to the configured mobile cookie host', () => {
    vi.stubEnv('VITE_USER_DOMAIN_ROUTING', 'enabled');
    vi.stubGlobal('location', { hostname: 'tagback.chiro1.cloud' });
    vi.stubGlobal('navigator', { userAgent: 'iPhone', maxTouchPoints: 5 });
    vi.stubGlobal('matchMedia', () => ({ matches: true }));
    expect(canonicalLoginUrl()).toBe('https://m.tagback.chiro1.cloud/mobile/login');
    vi.stubGlobal('location', { hostname: 'm.tagback.chiro1.cloud' });
    expect(canonicalLoginUrl()).toBeUndefined();
  });
  it('keeps DNS-unprovisioned routing disabled by default', async () => {
    vi.stubEnv('VITE_USER_DOMAIN_ROUTING', '');
    expect(await routeUserDomain()).toBe(false);
  });
});
