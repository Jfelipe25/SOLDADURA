const CACHE_NAME = 'soldadura-cache-v1';
const URLS_TO_CACHE = [
  '/',
  '/index.html',
  '/manifest.json',
  '/icon-192.png',
  '/icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(URLS_TO_CACHE))
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
      )
    )
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;

  if (
    request.url.endsWith('/icon-192.png') ||
    request.url.endsWith('/icon-512.png') ||
    request.url.endsWith('/manifest.json') ||
    request.mode === 'navigate'
  ) {
    event.respondWith(
      caches.match(request).then(response => response || fetch(request))
    );
    return;
  }
});
