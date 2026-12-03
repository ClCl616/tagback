import { useEffect, useState } from 'react';

// Presentation policy only. Authentication and authorization remain server-owned.
// A resized desktop window must not mount code/account/session components.
export function useMobileExperience() {
  const read = () =>
    (/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) ||
      (navigator.maxTouchPoints > 1 && matchMedia('(pointer: coarse)').matches)) &&
    matchMedia('(max-width: 767px)').matches;
  const [mobile, setMobile] = useState(read);
  useEffect(() => {
    const query = matchMedia('(max-width: 767px)');
    const update = () => setMobile(read());
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return mobile;
}
