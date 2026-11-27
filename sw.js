// Offline-Unterstützung: erst Netz, bei Fehler aus dem Cache (so kommen Updates sofort an).
const CACHE = 'athletik-v4';
const SHELL = ['./', 'index.html', 'styles.css', 'manifest.json', 'icon.svg',
  'js/app.js', 'js/data.js', 'js/plan.js', 'js/store.js', 'js/charts.js', 'js/workout.js',
  'js/anim.js', 'js/anims.js'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request).then((r) => r || caches.match('index.html'))),
  );
});
