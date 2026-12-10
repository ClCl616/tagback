export function isMobileDevice(userAgent: string, touchPoints: number, coarse: boolean) {
  return (
    /Android|iPhone|iPad|iPod|Mobile/i.test(userAgent) ||
    (touchPoints > 1 && (coarse || /Macintosh/i.test(userAgent)))
  );
}

// Only user-web paths participate. API, admin, kiosk and OAuth endpoints stay untouched.
export function userDomainTarget(url: URL, mobile: boolean): string | undefined {
  if (!['tagback.chiro1.cloud', 'm.tagback.chiro1.cloud'].includes(url.hostname)) return;
  if (!(url.pathname === '/' || /^\/mobile(?:\/|$)/.test(url.pathname))) return;
  // Existing OAuth attempts must finish on the host holding their __Host- cookie.
  if (
    /^\/mobile\/signup(?:\/|$)/.test(url.pathname) ||
    (/^\/mobile\/login(?:\/|$)/.test(url.pathname) && url.searchParams.has('oauth'))
  )
    return;
  if (mobile && url.hostname === 'tagback.chiro1.cloud') {
    const target = new URL(
      url.pathname === '/' ? '/mobile/items' : url.pathname,
      'https://m.tagback.chiro1.cloud',
    );
    target.search = url.search;
    target.hash = url.hash;
    return target.href;
  }
  if (!mobile && url.hostname === 'm.tagback.chiro1.cloud') {
    const target = new URL(
      /^\/mobile\/items(?:\/|$)/.test(url.pathname) ? url.pathname : '/mobile/items',
      'https://tagback.chiro1.cloud',
    );
    if (url.pathname.startsWith('/mobile/items')) target.search = url.search;
    return target.href;
  }
}

export async function routeUserDomain() {
  // Enable only after DNS/TLS and the mobile OAuth callback have been provisioned.
  if (import.meta.env.VITE_USER_DOMAIN_ROUTING !== 'enabled') return false;
  const mobile = isMobileDevice(
    navigator.userAgent,
    navigator.maxTouchPoints,
    matchMedia('(pointer: coarse)').matches,
  );
  const target = userDomainTarget(new URL(location.href), mobile);
  if (!target) return false;
  if (mobile) {
    // Preserve legacy apex-host sessions instead of silently dropping host-only cookies.
    try {
      const response = await fetch('/api/v1/auth/session', {
        credentials: 'same-origin',
        cache: 'no-store',
        signal: AbortSignal.timeout(5000),
      });
      if (response.ok || response.status !== 401) return false;
    } catch {
      return false;
    }
  }
  location.replace(target);
  return true;
}

// A new OAuth attempt must start on the host that will receive its host-only state cookie.
// This also covers an old apex session expiring during client-side navigation.
export function canonicalLoginUrl(): string | undefined {
  if (
    import.meta.env.VITE_USER_DOMAIN_ROUTING !== 'enabled' ||
    location.hostname !== 'tagback.chiro1.cloud'
  )
    return;
  if (
    isMobileDevice(
      navigator.userAgent,
      navigator.maxTouchPoints,
      matchMedia('(pointer: coarse)').matches,
    )
  )
    return 'https://m.tagback.chiro1.cloud/mobile/login';
}
