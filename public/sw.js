/*
 * Lets the page open without a connection. The network always comes first:
 * the saved copy is only used when the network fails, so it is never in the
 * way of a new version. src/scripts/offline.ts saves the copy.
 */
addEventListener('install', () => skipWaiting());
addEventListener('activate', (event) => event.waitUntil(clients.claim()));

addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  event.respondWith(
    fetch(request).catch(async (error) => {
      const saved =
        (await caches.match(request, { ignoreSearch: true })) ??
        (request.mode === 'navigate' ? await caches.match('/') : undefined);
      if (saved) return saved;
      throw error;
    }),
  );
});
