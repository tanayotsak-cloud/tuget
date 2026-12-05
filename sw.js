/* Offline support: precache the whole site + fonts, serve from cache, refresh in background. */
const CACHE = 'tuget-v7';
const KEEP = 'tuget-audio'; // AI voice files, managed by the page, survive updates
const FILES = [
  './', 'index.html', 'style.css', 'app.js', 'manifest.json', 'icon.svg',
  'data/vocab.js', 'data/audio.js', 'data/lessons.js', 'data/mock1.js', 'data/mock2.js', 'data/mock3.js'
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
    for (const k of await caches.keys()) if (k !== CACHE && k !== KEEP) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const font = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (url.origin !== location.origin && !font) return;
  if (url.pathname.includes('/audio/')) return; // the page caches audio itself
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    if (font) { // fonts never change: cache first
      const hit = await c.match(req);
      if (hit) return hit;
      try { const r = await fetch(req); if (r.ok) c.put(req, r.clone()); return r; } catch (err) { return Response.error(); }
    }
    // site files: network first (always fresh when online), cache when offline or slow (4s)
    const key = new Request(url.origin + url.pathname);
    try {
      const r = await Promise.race([
        fetch(new Request(req.url, { cache: 'no-cache' })),
        new Promise((_, rej) => setTimeout(() => rej(new Error('slow')), 4000))
      ]);
      if (r && r.ok) { c.put(key, r.clone()); return r; }
      throw new Error('bad');
    } catch (err) {
      const hit = await c.match(key, { ignoreSearch: true }) || (req.mode === 'navigate' && await c.match('index.html'));
      return hit || Response.error();
    }
  })());
});
