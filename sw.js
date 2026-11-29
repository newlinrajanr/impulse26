// Service Worker for RCP IMPULSE '26 PWA
// Enables 1-click App Installation and True Background Push Notifications on Mobile (Android & iOS 16.4+) and TV

const CACHE_NAME = 'rcp-impulse-v6';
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

// ==========================================
// BACKGROUND WEB PUSH NOTIFICATIONS
// Wakes up phone even when the app is completely closed
// ==========================================
self.addEventListener('push', (event) => {
  let data = {
    title: "RCP IMPULSE '26",
    body: "New official announcement published on the live portal!",
    icon: "/assets/icon-192.png",
    badge: "/assets/icon-192.png",
    url: "/#/"
  };

  if (event.data) {
    try {
      const parsed = event.data.json();
      data = Object.assign(data, parsed);
    } catch (e) {
      data.body = event.data.text() || data.body;
    }
  }

  const notificationOptions = {
    body: data.body,
    icon: data.icon || '/assets/icon-192.png',
    badge: data.badge || '/assets/icon-192.png',
    vibrate: [500, 150, 500, 150, 500],
    tag: 'rcp-impulse-announcement-' + (data.timestamp || Date.now()),
    renotify: true,
    requireInteraction: true,
    silent: false,
    data: {
      url: data.url || '/#/',
      timestamp: data.timestamp || Date.now()
    },
    actions: [
      { action: 'open', title: '👀 View Announcement' },
      { action: 'close', title: 'Dismiss' }
    ]
  };

  event.waitUntil(
    self.registration.showNotification(data.title, notificationOptions)
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  if (event.action === 'close') return;

  const targetUrl = (event.notification.data && event.notification.data.url) || '/#/';

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ('focus' in client) {
          if (client.url.includes(targetUrl) || targetUrl === '/#/') {
            return client.focus();
          }
          client.navigate(targetUrl);
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(targetUrl);
      }
    })
  );
});
