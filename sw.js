// Service Worker för Familjehubben – hanterar PWA + Firebase Cloud Messaging pushnotiser
importScripts('https://www.gstatic.com/firebasejs/11.6.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/11.6.1/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyBVPn_ywlaVFEZYbSfR8Mzzv6bFqqAwK94",
  authDomain: "familjehubben-55c45.firebaseapp.com",
  projectId: "familjehubben-55c45",
  storageBucket: "familjehubben-55c45.firebasestorage.app",
  messagingSenderId: "785082032551",
  appId: "1:785082032551:web:21ca728ee19280f291d682"
});

const messaging = firebase.messaging();

// Tar emot bakgrundsnotiser om en ren data-payload skickas
messaging.onBackgroundMessage((payload) => {
  if (payload && payload.notification) return;
  const title = (payload && payload.data && payload.data.title) || 'Familjehubben';
  const body = (payload && payload.data && payload.data.body) || '';
  self.registration.showNotification(title, {
    body,
    tag: (payload && payload.data && payload.data.tag) || 'familjehubben',
    data: { url: (payload && payload.data && payload.data.url) || 'https://pereiman93.github.io/Familjehubben/' }
  });
});

// Öppna eller fokusera Familjehubben när användaren klickar på en notis
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url) || 'https://pereiman93.github.io/Familjehubben/';
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if (client.url.startsWith('https://pereiman93.github.io/Familjehubben') && 'focus' in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) return clients.openWindow(targetUrl);
    })
  );
});

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil(
    ('caches' in self
      ? caches.keys().then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
      : Promise.resolve()
    ).then(() => self.clients.claim())
  );
});