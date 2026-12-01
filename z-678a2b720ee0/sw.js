const prefix = 'zdjecie-na-haft-' + self.registration.scope + '-';
const cacheName = prefix + '2';
const assets = [
  './', './index.html', './estilos.css', './app.js', './dmc.js', './manifest.webmanifest',
  './ikona.svg', './ikona-192.png', './ikona-512.png', './Jak-wybrac-dobre-zdjecie.pdf'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(assets)));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith(prefix) && name !== cacheName).map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    const key = request.mode === 'navigate' ? './index.html' : request;
    return (await cache.match(key)) || fetch(request);
  })());
});
