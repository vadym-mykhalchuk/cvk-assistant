self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SIMULATE_PUSH') {
    const { title, options, delayMs } = event.data;
    
    // Use setTimeout to simulate receiving a push later.
    // In a real app, you'd use the 'push' event listener receiving data from a server.
    setTimeout(() => {
      self.registration.showNotification(title, options);
    }, delayMs || 10000);
  }
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      if (clientList.length > 0) {
        return clientList[0].focus();
      }
      if (clients.openWindow) {
        return clients.openWindow('/');
      }
    })
  );
});
