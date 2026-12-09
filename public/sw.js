/*
 * Service worker for Ramsay Hunt – The Understanding Hub.
 *
 * Offline behaviour:
 *  - Core app shell + key pages are pre-cached on install.
 *  - Visited pages are cached at runtime (stale-while-revalidate), so any
 *    page you have opened before remains readable offline.
 *  - Hashed Next.js assets are cache-first (immutable).
 *  - Personal tool data lives in localStorage and is never cached here.
 */

const VERSION = 'rhs-v3';
const PRECACHE = [
  '/',
  '/urgent',
  '/symptoms',
  '/knowledge',
  '/living',
  '/benefits',
  '/family',
  '/tools',
  '/search',
  '/anatomy',
  '/anatomy/nerves',
  '/day-in-life',
  '/recovery',
  '/manifest.webmanifest',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(VERSION)
      .then((cache) =>
        Promise.all(
          PRECACHE.map((url) =>
            cache.add(new Request(url, { cache: 'reload' })).catch(() => undefined)
          )
        )
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Navigations: network first so updates arrive, cached copy for offline.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(VERSION).then((cache) => cache.put(request, copy)).catch(() => undefined);
          return response;
        })
        .catch(() =>
          caches.match(request).then((cached) => cached || caches.match('/') || Response.error())
        )
    );
    return;
  }

  // Hashed build assets: cache first (they never change for a given hash).
  if (url.pathname.startsWith('/_next/static/')) {
    event.respondWith(
      caches.match(request).then(
        (cached) =>
          cached ||
          fetch(request).then((response) => {
            const copy = response.clone();
            caches.open(VERSION).then((cache) => cache.put(request, copy)).catch(() => undefined);
            return response;
          })
      )
    );
    return;
  }

  // Other same-origin GET (images, manifest, icons): stale-while-revalidate.
  if (url.pathname.startsWith('/icons/') || url.pathname === '/manifest.webmanifest') {
    event.respondWith(
      caches.match(request).then((cached) => {
        const network = fetch(request)
          .then((response) => {
            if (response.ok) {
              const copy = response.clone();
              caches.open(VERSION).then((cache) => cache.put(request, copy)).catch(() => undefined);
            }
            return response;
          })
          .catch(() => cached);
        return cached || network;
      })
    );
  }
});
