const CACHE = 'wortgipfel-f4b5169dc6d0';
const FILES = ["./","LICENSES.txt","_expo/static/js/web/index-ce8f24f72bf923f2e9d581670eb12ede.js","assets/assets/sounds/accept.ac0dcac2016d0b2aa8fef03cb08d1392.wav","assets/assets/sounds/finish.637cec9eeb9c098c7081ec98da2dde48.wav","assets/assets/sounds/place.080844f45681f3fc4ce4e50a716148a9.wav","assets/assets/sounds/reject.cce7467e731557a1c0f43d354853ca91.wav","favicon.ico","icon.png","index.html","manifest.webmanifest","metadata.json"];
self.addEventListener('install', (e) => e.waitUntil(
  caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(
  caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('wortgipfel-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method === 'GET') e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request)));
});
