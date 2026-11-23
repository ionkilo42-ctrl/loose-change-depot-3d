/* Loose Change Depot service worker.
   Caches app styling and brand files. Simulator data and /api/* remain network-only. */
const CACHE = 'lcd-shell-lc-v4-__BUILD__';
const SHELL = [
  '/app/lcd-shared.css', '/manifest.webmanifest',
  '/app/icons/icon-lc-v3-16.png', '/app/icons/icon-lc-v3-32.png', '/app/icons/icon-lc-v3-48.png',
  '/app/icons/icon-lc-v3-192.png', '/app/icons/icon-lc-v3-512.png', '/app/icons/apple-touch-icon-lc-v3.png',
  '/assets/brand/loose_change_depot_static_lockup.png', '/assets/brand/lockup_original_crop.png',
  '/assets/brand/monogram_from_original_gif.png', '/assets/brand/loose_change_depot_brand_intro.gif',
  '/assets/brand/icon_16.png', '/assets/brand/icon_32.png', '/assets/brand/icon_48.png',
  '/assets/brand/icon_180.png', '/assets/brand/icon_192.png', '/assets/brand/icon_512.png',
];
self.addEventListener('message', (e) => { if (e.data === 'skipWaiting') self.skipWaiting(); });
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  // Delete every other cache, including any left by older builds.
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  if (req.mode === 'navigate') { e.respondWith(fetch(req)); return; }
  if (url.pathname.startsWith('/api/')) return; // API: always the network, never a cached or synthesized response
  // Shell files: network first (so a fix reaches phones immediately), cache only when offline.
  if (SHELL.includes(url.pathname)) e.respondWith(fetch(req, { cache: 'no-cache' }).then((r) => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then((x) => x.put(req, c)); } return r; }).catch(() => caches.match(req).then((hit) => hit || Response.error())));
  // Everything else: default network handling (browser HTTP cache with private, no-cache revalidation).
});
