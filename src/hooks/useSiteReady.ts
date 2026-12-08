import { useEffect, useState } from 'react';

export const SITE_READY_EVENT = 'site-ready';

/** True once the loading screen has finished its work and the curtain is opening. */
export function markSiteReady() {
  document.documentElement.dataset.ready = '1';
  window.dispatchEvent(new Event(SITE_READY_EVENT));
}

export function useSiteReady() {
  const [ready, setReady] = useState(() => typeof document !== 'undefined' && document.documentElement.dataset.ready === '1');
  useEffect(() => {
    if (document.documentElement.dataset.ready === '1') {
      setReady(true);
      return;
    }
    const on = () => setReady(true);
    window.addEventListener(SITE_READY_EVENT, on);
    return () => window.removeEventListener(SITE_READY_EVENT, on);
  }, []);
  return ready;
}
