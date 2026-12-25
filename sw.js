const CACHE = 'wortgipfel-f4ea1fe79457';
const FILES = ["./","LICENSES.txt","_expo/static/js/web/index-65b70e191b22ab102ef37dcfece91f64.js","assets/assets/ridge.2ff8c512ad6010e3cf3209dc7e5abf97.png","assets/assets/sounds/accept.ac0dcac2016d0b2aa8fef03cb08d1392.wav","assets/assets/sounds/blaze.f67851f06fd2196873de75cd34f92121.wav","assets/assets/sounds/finish.637cec9eeb9c098c7081ec98da2dde48.wav","assets/assets/sounds/flame.2cce32021914f3598109eb3eccf21cfe.wav","assets/assets/sounds/levelup.8ff482b1795eacbf295a999c88d78d4c.wav","assets/assets/sounds/place.080844f45681f3fc4ce4e50a716148a9.wav","assets/assets/sounds/record.939b8dceb69859a31a92cdc054c589c2.wav","assets/assets/sounds/reject.cce7467e731557a1c0f43d354853ca91.wav","assets/assets/symbols/bolt.9cc8052982ac0d6c057a0073332d0008.png","assets/assets/symbols/bulb.f50045a8b3fbdab9e56a7c485ca6198b.png","assets/assets/symbols/calendar.7ed0958ebb86d12ef9a500cffa0b6f57.png","assets/assets/symbols/coin.856079e0f8a40ca3f7ac3a40be37ee37.png","assets/assets/symbols/crown.eb1b62d5cb4f8c12be5968c9f0574444.png","assets/assets/symbols/cup.8dbfdacb6ce095e13db459fa712ec100.png","assets/assets/symbols/diamond.1dcaa2e2c447b0409a4a0a794a1240c4.png","assets/assets/symbols/flame.11bd08f7e2c14a55355926d83e2822f2.png","assets/assets/symbols/hand.5629820b2af7073f8ead3a08c6a90b47.png","assets/assets/symbols/lock.645ef3140d8aa67a1cb58b5b355fe5e6.png","assets/assets/symbols/medal.1d1a5e062d590edd74aa93e0dc93b218.png","assets/assets/symbols/mute.0327650345eb18565f5fb8faa114fb61.png","assets/assets/symbols/puzzle.24bf855bf845daf5b6c4312c83664668.png","assets/assets/symbols/rocket.342be31f29d037925fee29f09bccf560.png","assets/assets/symbols/share.f7b6308572aa44f88a1ad8f760a91b90.png","assets/assets/symbols/sound.4a076893f13377db64786bf80e5e04b3.png","assets/assets/symbols/star.b0eec748735eb61f48d9830c80c8e470.png","assets/assets/symbols/target.0d883bb51f2a32b06d0139b6ca852f6c.png","favicon.ico","icon.png","index.html","manifest.webmanifest","metadata.json"];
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
