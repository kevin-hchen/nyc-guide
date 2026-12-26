// Keeps a full copy of the map on the phone so it opens without a connection.
const CACHE = 'nyc-trip-map';
const FILES = ['./', 'index.html', 'streets.json', 'areas.json', 'numbers.json', 'glyphs.json', 'walk.json', 'maplibre-gl.js', 'maplibre-gl.css', 'dm-sans.woff2', 'manifest.webmanifest', 'icon-180.png', 'icon-512.png'];
const url = f => new URL(f, self.registration.scope).href;
const fresh = async key => {
  const res = await fetch(key, { cache: 'no-cache' });
  if (res.ok) await (await caches.open(CACHE)).put(key, res.clone());
  return res;
};
self.addEventListener('install', e => e.waitUntil(Promise.all(FILES.map(f => fresh(url(f)).then(r => { if (!r.ok) throw Error(f); }))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || !u.href.startsWith(self.registration.scope)) return;
  const key = u.origin + u.pathname;
  const page = e.request.mode === 'navigate';
  e.respondWith((async () => {
    const saved = await caches.match(key) || (page && await caches.match(url('index.html')));
    const net = fresh(key);
    if (!saved) return net;
    e.waitUntil(net.catch(() => {}));
    if (!page) return saved;
    // The page itself: newest version if the network answers quickly, otherwise the saved one.
    return Promise.race([net.then(r => r.ok ? r : saved).catch(() => saved), new Promise(r => setTimeout(() => r(saved), 2500))]);
  })());
});
