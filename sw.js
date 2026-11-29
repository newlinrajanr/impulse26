// Service Worker for RCP IMPULSE '26 PWA
// Enables 1-click App Installation on Mobile Phones (Android/iOS) and Smart TVs (Teachmint X)

const CACHE_NAME = 'rcp-impulse-v5';
const STATIC_ASSETS = [
  './',
  'index.html',
  'manifest.json',
  'assets/icon-192.png',
  'assets/icon-512.png',
  'assets/favicon.png',
  'assets/rcp-seal-logo.png',
  'assets/rathinam-header-banner.jpg',
  'assets/theme-bg.jpg',
  'assets/announcement-chime.mp3'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS).catch(() => {});
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // For live state API or dynamic data, ALWAYS fetch from network
  if (url.pathname.includes('/api/') || url.pathname.includes('/data/') || url.search.includes('v=')) {
    event.respondWith(
      fetch(event.request).catch(() => caches.match(event.request))
    );
    return;
  }

  // Network first with cache fallback for HTML and scripts
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
