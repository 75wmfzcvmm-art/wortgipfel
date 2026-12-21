const CACHE = 'wortgipfel-0dd02020caec';
const FILES = ["./","LICENSES.txt","_expo/static/js/web/index-cd55d8169b2f92754521d3a72e8b3894.js","assets/assets/sounds/accept.ac0dcac2016d0b2aa8fef03cb08d1392.wav","assets/assets/sounds/finish.637cec9eeb9c098c7081ec98da2dde48.wav","assets/assets/sounds/place.080844f45681f3fc4ce4e50a716148a9.wav","assets/assets/sounds/reject.cce7467e731557a1c0f43d354853ca91.wav","favicon.ico","icon.png","index.html","manifest.webmanifest","metadata.json"];
self.addEventListener('install', (e) => e.waitUntil(
  caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(
  caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('wortgipfel-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const cached = () => caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req));
  if (req.mode !== 'navigate') return e.respondWith(cached());
  // Die Startseite zuerst frisch holen, sonst zeigt die installierte App nach einem Update den alten Stand.
  e.respondWith(Promise.race([
    fetch(req.url, { cache: 'no-cache' }).then((res) => (res.ok && !res.redirected ? res : Promise.reject())),
    new Promise((_, reject) => setTimeout(reject, 3000)),
  ]).catch(cached));
});
