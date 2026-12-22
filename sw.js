const CACHE = 'wortgipfel-9a6b03048407';
const FILES = ["./","LICENSES.txt","_expo/static/js/web/index-155c251a0835af13923ba0ae91125f39.js","assets/assets/sounds/accept.ac0dcac2016d0b2aa8fef03cb08d1392.wav","assets/assets/sounds/finish.637cec9eeb9c098c7081ec98da2dde48.wav","assets/assets/sounds/flame.2cce32021914f3598109eb3eccf21cfe.wav","assets/assets/sounds/levelup.8ff482b1795eacbf295a999c88d78d4c.wav","assets/assets/sounds/place.080844f45681f3fc4ce4e50a716148a9.wav","assets/assets/sounds/record.939b8dceb69859a31a92cdc054c589c2.wav","assets/assets/sounds/reject.cce7467e731557a1c0f43d354853ca91.wav","assets/assets/symbols/bolt.d03bd2dadd0c22f5a5b69e6e94cd3342.png","assets/assets/symbols/bulb.09d2b4aa2c457258ea2640c456a59611.png","assets/assets/symbols/calendar.9b22d7725b52ec6ab8a0daf2670c403a.png","assets/assets/symbols/coin.063b133c1772501d714c2f49c701f193.png","assets/assets/symbols/crown.aab267bb90a287e7473b94c7b658983c.png","assets/assets/symbols/cup.55af1d9089197b3e1e4c799a27aaab53.png","assets/assets/symbols/diamond.3c1d5b0fd45cd143eefbcbca6c6a6d4c.png","assets/assets/symbols/flame.4c4b3029e0a81a0eaed19d2c7b90b34a.png","assets/assets/symbols/hand.40e3922e63f0a22c20cd4c462f744d2f.png","assets/assets/symbols/lock.43764b6184a4e026cfb623d3e71a2ac5.png","assets/assets/symbols/medal.42eb71a8a46199608e86aa083bc2195a.png","assets/assets/symbols/mute.09a7aa0c7a6cdabb6ee6d09e95f88555.png","assets/assets/symbols/puzzle.24c8460b01b1b08d54c093a683af93cb.png","assets/assets/symbols/rocket.2314dd374dcb7c0f2efff2e2e6172fc2.png","assets/assets/symbols/share.57b04c73e459c085e7733cf84bd6ef49.png","assets/assets/symbols/sound.4f821200626866dd948114af3e59927f.png","assets/assets/symbols/star.9f3cf4a2c316b02d85409a80fa8114e8.png","assets/assets/symbols/target.d6ff67507781314cf481ae6f35e49541.png","favicon.ico","icon.png","index.html","manifest.webmanifest","metadata.json"];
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
