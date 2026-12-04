import { useState } from 'react';

// Presentation policy only. Authentication and authorization remain server-owned.
// A resized desktop window must not mount code/account/session components.
export function useMobileExperience() {
  // Device policy must survive rotation; viewport breakpoints only control layout.
  const [mobile] = useState(
    () =>
      /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) ||
      (navigator.maxTouchPoints > 1 && matchMedia('(pointer: coarse)').matches),
  );
  return mobile;
}
