// Offline-Unterstützung: erst Netz, bei Fehler aus dem Cache (so kommen Updates sofort an).
const CACHE = 'athletik-v19';
const SHELL = ['./', 'index.html', 'styles.css', 'manifest.json', 'icon.svg', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png',
  'js/app.js', 'js/data.js', 'js/plan.js', 'js/store.js', 'js/charts.js', 'js/workout.js',
  'js/anim.js', 'js/anims.js', 'js/strava.js', 'js/musclemap.js'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // GitHub Pages erlaubt dem Browser, Dateien 10 min zwischenzuspeichern. 'no-cache' fragt
  // trotzdem jedes Mal beim Server nach (unverändert = kurze 304-Antwort), damit Updates sofort da sind.
  const req = e.request.mode === 'navigate'
    ? new Request(e.request.url, { cache: 'no-cache', credentials: 'same-origin' })
    : new Request(e.request, { cache: 'no-cache' });
  e.respondWith(
    fetch(req).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request).then((r) => r || caches.match('index.html'))),
  );
});
