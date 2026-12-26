/* 인터넷이 끊겨도 열리게 한다. 우리 파일은 늘 새것을 먼저 받고, 안 되면 저장해 둔 것을 쓴다. 폰트는 저장해 둔 것을 먼저 쓴다 */
const V = 'handy-fabc197a', CORE = ["./", "words.js", "charts.js", "talk.js", "app.js", "manifest.webmanifest", "img/logo-s.webp", "img/logo-w-s.webp", "img/logo-w.webp", "img/logo.webp", "img/icon.png", "img/icon-192.png"];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V && x !== 'handy-font').map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET') return;
  if (u.origin === location.origin) e.respondWith(fetch(r).then(x => { if (x.ok && x.status === 200) { const y = x.clone(); e.waitUntil(caches.open(V).then(c => c.put(r, y))) } return x }).catch(async () => await caches.match(r, { ignoreSearch: true }) || (r.mode === 'navigate' && await caches.match('./')) || Response.error()));
  else if (u.hostname === 'cdn.jsdelivr.net') e.respondWith(caches.match(r).then(m => m || fetch(r).then(x => { if (x.ok) { const y = x.clone(); e.waitUntil(caches.open('handy-font').then(c => c.put(r, y))) } return x })));
});
