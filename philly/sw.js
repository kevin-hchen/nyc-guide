// Keeps a full copy of the map on the phone so it opens without a connection.
const CACHE = 'philly-trip-map';
const FILES = ['./', 'index.html', 'streets-2.json', 'areas-2.json', 'numbers-2.json', 'glyphs.json', 'walk-2.json', 'maplibre-gl.js', 'maplibre-gl.css', 'manifest.webmanifest', 'icon-180.png', 'icon-512.png'];
// Photos live on Wikimedia Commons; keep copies so they show offline too.
const PICS = [];
const PIC = 'philly-trip-photos';
const pic = async u => {
  const c = await caches.open(PIC), hit = await c.match(u);
  if (hit) return hit;
  const res = await fetch(u, { mode: 'cors', credentials: 'omit' }).catch(() => fetch(u, { mode: 'no-cors' }));
  if (res.ok || res.type === 'opaque') await c.put(u, res.clone());
  return res;
};
const url = f => new URL(f, self.registration.scope).href;
const fresh = async key => {
  const res = await fetch(key, { cache: 'no-cache' });
  if (res.ok) await (await caches.open(CACHE)).put(key, res.clone());
  return res;
};
self.addEventListener('install', e => e.waitUntil(Promise.all(FILES.map(f => fresh(url(f)).then(r => { if (!r.ok) throw Error(f); }))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim().then(async () => { const c = await caches.open(CACHE), keep = FILES.map(url); for (const r of await c.keys()) if (!keep.includes(r.url)) await c.delete(r); PICS.reduce((p, u) => p.then(() => pic(u)).catch(() => {}), Promise.resolve()); })));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.hostname === 'thumb.wikimedia.org') { e.respondWith(pic(u.href)); return; }
  if (e.request.method !== 'GET' || !u.href.startsWith(self.registration.scope)) return;
  if (u.href.startsWith(url('philly/'))) return; // the Philly map looks after itself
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
