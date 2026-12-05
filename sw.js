/* Offline support: precache the whole site + fonts, serve from cache, refresh in background. */
const CACHE = 'tuget-v3';
const FILES = [
  './', 'index.html', 'style.css', 'app.js', 'manifest.json', 'icon.svg',
  'data/vocab.js', 'data/lessons.js', 'data/mock1.js', 'data/mock2.js', 'data/mock3.js'
];
const FONT_CSS = 'https://fonts.googleapis.com/css2?family=Mali:wght@400;600;700&family=Nunito:wght@400;700;800&display=swap';

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))); // bypass HTTP cache so we never store stale files
    try { // fonts are optional: the site falls back to system fonts
      const r = await fetch(FONT_CSS);
      if (r.ok) {
        const css = await r.clone().text();
        await c.put(FONT_CSS, r);
        const urls = [...css.matchAll(/url\((https:[^)]+)\)/g)].map(m => m[1]);
        await Promise.all(urls.map(u => fetch(u).then(x => x.ok && c.put(u, x)).catch(() => {})));
      }
    } catch (err) {}
    self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const font = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (url.origin !== location.origin && !font) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const hit = await c.match(req, { ignoreSearch: !font });
    const net = fetch(font ? req : new Request(req.url, { cache: 'no-cache' })).then(r => { if (r && r.ok) c.put(req, r.clone()); return r; }).catch(() => null);
    if (hit) { e.waitUntil(net); return hit; }
    const r = await net;
    if (r) return r;
    if (req.mode === 'navigate') return (await c.match('index.html')) || Response.error();
    return Response.error();
  })());
});
