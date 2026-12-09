'use client';

import { useEffect } from 'react';

/**
 * Registers the service worker for offline access to cached pages.
 * Only runs in production builds over a secure context; development
 * service workers are skipped to avoid stale dev caches.
 */
export function ServiceWorkerRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') return;
    if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return;
    if (!window.isSecureContext) return;
    const register = () => {
      navigator.serviceWorker.register('/sw.js').catch(() => {
        // Offline support degrades to online-only; the site still works.
      });
    };
    if (document.readyState === 'complete') register();
    else window.addEventListener('load', register, { once: true });
    return () => window.removeEventListener('load', register);
  }, []);
  return null;
}
