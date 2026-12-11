// CycleSync moved to jahody.github.io/cycle/. This worker replaces the old cached app:
// it clears its caches, unregisters itself and reloads open pages onto the redirect.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) await caches.delete(k);
    await self.registration.unregister();
    for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url);
  })());
});
