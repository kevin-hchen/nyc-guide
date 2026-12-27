// Keeps a full copy of the map on the phone so it opens without a connection.
const CACHE = 'nyc-trip-map';
const FILES = ['./', 'index.html', 'streets-2.json', 'areas-2.json', 'numbers-2.json', 'glyphs.json', 'walk-2.json', 'maplibre-gl.js', 'maplibre-gl.css', 'manifest.webmanifest', 'icon-180.png', 'icon-512.png'];
// Photos live on Wikimedia Commons; keep copies so they show offline too.
const PICS = [
 "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Katz%E2%80%99s_Delicatessen_%282024%29-L1005652.jpg/330px-Katz%E2%80%99s_Delicatessen_%282024%29-L1005652.jpg",
 "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Katz%E2%80%99s_Delicatessen_%282024%29-L1005652.jpg/960px-Katz%E2%80%99s_Delicatessen_%282024%29-L1005652.jpg",
 "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Ordering_at_the_counter_%289382487270%29.jpg/960px-Ordering_at_the_counter_%289382487270%29.jpg",
 "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Bubby%27s_%2853877702143%29.jpg/330px-Bubby%27s_%2853877702143%29.jpg",
 "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Bubby%27s_%2853877702143%29.jpg/960px-Bubby%27s_%2853877702143%29.jpg",
 "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Blueberry_pie_at_Bubby%27s_TriBeCa%2C_August_2009.jpg/960px-Blueberry_pie_at_Bubby%27s_TriBeCa%2C_August_2009.jpg",
 "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Steak-frites_as_served_at_Le_Relais_de_Venise_-_L%27Entrecote.jpg/330px-Steak-frites_as_served_at_Le_Relais_de_Venise_-_L%27Entrecote.jpg",
 "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Steak-frites_as_served_at_Le_Relais_de_Venise_-_L%27Entrecote.jpg/960px-Steak-frites_as_served_at_Le_Relais_de_Venise_-_L%27Entrecote.jpg",
 "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Le_Relais_de_Venise_-_L%27Entrecote_%28New_York%29.jpg/960px-Le_Relais_de_Venise_-_L%27Entrecote_%28New_York%29.jpg",
 "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Scarr%27s_Pizza.jpg/330px-Scarr%27s_Pizza.jpg",
 "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Scarr%27s_Pizza.jpg/960px-Scarr%27s_Pizza.jpg",
 "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Apollo_Bagels_%2853716360259%29.jpg/330px-Apollo_Bagels_%2853716360259%29.jpg",
 "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Apollo_Bagels_%2853716360259%29.jpg/960px-Apollo_Bagels_%2853716360259%29.jpg",
 "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Magnolia_Bakery_%283420513728%29.jpg/330px-Magnolia_Bakery_%283420513728%29.jpg",
 "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Magnolia_Bakery_%283420513728%29.jpg/960px-Magnolia_Bakery_%283420513728%29.jpg",
 "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Magnolia_Bakery%2C_401_Bleecker_Street%2C_New_York%2C_NY_10014%2C_USA_-_Jan_2013_A.JPG/960px-Magnolia_Bakery%2C_401_Bleecker_Street%2C_New_York%2C_NY_10014%2C_USA_-_Jan_2013_A.JPG",
 "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Aim%C3%A9_Leon_Dore_store_interior.jpg/330px-Aim%C3%A9_Leon_Dore_store_interior.jpg",
 "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Aim%C3%A9_Leon_Dore_store_interior.jpg/960px-Aim%C3%A9_Leon_Dore_store_interior.jpg",
 "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Aim%C3%A9_Leon_Dore_Store_Entrance.jpg/960px-Aim%C3%A9_Leon_Dore_Store_Entrance.jpg",
 "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Dashwood_Books_%2832921364445%29.jpg/330px-Dashwood_Books_%2832921364445%29.jpg",
 "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Dashwood_Books_%2832921364445%29.jpg/960px-Dashwood_Books_%2832921364445%29.jpg",
 "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Dashwood_Books_%2832106543833%29.jpg/960px-Dashwood_Books_%2832106543833%29.jpg",
 "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/International_Center_of_Photography_at_79_Essex_Street.jpg/330px-International_Center_of_Photography_at_79_Essex_Street.jpg",
 "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/International_Center_of_Photography_at_79_Essex_Street.jpg/960px-International_Center_of_Photography_at_79_Essex_Street.jpg",
 "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Chambers_St_W_Bway_td_%282022-03-28%29_01_-_Philip_Williams_Posters_%28122_Chambers_Street%29.jpg/330px-Chambers_St_W_Bway_td_%282022-03-28%29_01_-_Philip_Williams_Posters_%28122_Chambers_Street%29.jpg",
 "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Chambers_St_W_Bway_td_%282022-03-28%29_01_-_Philip_Williams_Posters_%28122_Chambers_Street%29.jpg/960px-Chambers_St_W_Bway_td_%282022-03-28%29_01_-_Philip_Williams_Posters_%28122_Chambers_Street%29.jpg",
 "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Winter_Village_at_Bryant_Park_%28December_2023%29_03.jpg/330px-Winter_Village_at_Bryant_Park_%28December_2023%29_03.jpg",
 "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Winter_Village_at_Bryant_Park_%28December_2023%29_03.jpg/960px-Winter_Village_at_Bryant_Park_%28December_2023%29_03.jpg"
];
const PIC = 'nyc-trip-photos';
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
