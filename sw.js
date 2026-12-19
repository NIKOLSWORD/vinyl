// Keeps the page itself on the phone, so it opens fast and without internet.
const NAME = 'vinyl-page-2367ce2485', SHELL = ["./","fonts/figtree.woff2","fonts/grace.woff2","img/stickers/star-purple.webp","img/stickers/butterfly.webp","img/stickers/needle.webp","img/stickers/kiss.webp","img/stickers/mic.webp","img/stickers/cassette.webp","img/stickers/plaster-heart.webp","img/stickers/pin-long.webp","img/stickers/ring-purple.webp","img/stickers/star-black.webp","img/stickers/necklace.webp","img/stickers/gem-purple.webp","img/stickers/star-silver.webp","img/stickers/compass.webp","img/stickers/butterfly2.webp","img/stickers/gem-pink.webp","img/stickers/ring-gem.webp","img/stickers/pick.webp","img/stickers/star-red.webp","img/stickers/plaster-silver.webp","img/stickers/butterfly-light.webp","img/stickers/gem.webp","img/stickers/ring-flower.webp","img/stickers/beads.webp","img/stickers/ring-star.webp","img/stickers/plaster-star.webp","img/stickers/pins.webp","img/stickers/gem-red.webp","img/stickers/pin-chain.webp","img/stickers/lipstick.webp","img/stickers/scribble.webp","img/stickers/ring.webp","img/stickers/pin.webp","img/stickers/cherry.webp","img/stickers/plaster-red.webp"];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(NAME).then(c => c.addAll(SHELL.map(f => new Request(f, {cache: 'reload'}))))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('vinyl-page-') && n !== NAME).map(n => caches.delete(n)))).then(() => clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/d/')) return;
  const saved = () => caches.match(e.request.mode === 'navigate' ? './' : e.request);
  if (e.request.mode !== 'navigate') return e.respondWith(saved().then(r => r || fetch(e.request)));
  const live = fetch(e.request.url, {cache: 'no-cache'});                       // newest page if the internet answers within 4 seconds, else the saved one
  e.respondWith(Promise.race([live, new Promise((_, no) => setTimeout(no, 4000))]).catch(() => saved().then(r => r || live)));
});
