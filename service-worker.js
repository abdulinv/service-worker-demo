// Runs once when the service worker is installed\

const CACHE_NAME = 'v1_cache_example';
const urlsToCache = [
  '/offline.html',
];
self.addEventListener('install', (event) => {
  console.log('🛠️ Service Worker installed');
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Caching offline page');
        return cache.addAll(urlsToCache);
      })
  );
});

// Runs when the service worker starts controlling pages
self.addEventListener('activate', (event) => {
  console.log('🚀 Service Worker activated');
});

// Can listen for fetch events (optional)
self.addEventListener('fetch', (event) => {
  console.log('📡 Fetching:', event.request.url);
  event.respondWith(
    fetch(event.request).catch(() => {
      return caches.match('/offline.html');
    })
  );
});


