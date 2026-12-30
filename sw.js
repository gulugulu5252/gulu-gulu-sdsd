self.addEventListener('push', e => {
  const d = e.data.json();
  e.waitUntil(self.registration.showNotification('GULUGULU', { body: d.body, icon: 'icon.png', tag: d.tag, renotify: true }));
});
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(clients.openWindow('./')); });
