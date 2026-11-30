// Service Worker for RCP IMPULSE '26
// Self-cleanup & live network-first strategy

const CACHE_NAME = 'rcp-impulse-v9-live';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => caches.delete(key))
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  // Always fetch fresh from network for all HTML and JS
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});

// Push notification handlers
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
      data = Object.assign(data, event.data.json());
    } catch (e) {
      data.body = event.data.text() || data.body;
    }
  }

  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: data.icon || '/assets/icon-192.png',
      badge: data.badge || '/assets/icon-192.png',
      vibrate: [500, 150, 500, 150, 500],
      tag: 'rcp-impulse-announcement-' + Date.now(),
      data: { url: data.url || '/#/' }
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ('focus' in client) return client.focus();
      }
      if (clients.openWindow) return clients.openWindow('/#/');
    })
  );
});
