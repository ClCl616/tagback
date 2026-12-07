import { useState } from 'react';
import { isMobileDevice } from './devicePolicy';

// Presentation policy only. Authentication and authorization remain server-owned.
// A resized desktop window must not mount code/account/session components.
export function useMobileExperience() {
  // Device policy must survive rotation; viewport breakpoints only control layout.
  const [mobile] = useState(() =>
    isMobileDevice(
      navigator.userAgent,
      navigator.maxTouchPoints,
      matchMedia('(pointer: coarse)').matches,
    ),
  );
  return mobile;
}
