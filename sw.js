self.addEventListener("push", e => {
  const d = e.data ? e.data.json() : {};
  e.waitUntil(self.registration.showNotification(d.title || "JusteShop", { body: "Touchez pour lire.", data: d.url || "./", vibrate: [200] }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(clients.openWindow(new URL(e.notification.data, self.registration.scope).href));
});
