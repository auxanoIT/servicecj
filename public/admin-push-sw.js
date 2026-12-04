/* global self, clients */

self.addEventListener("push", (event) => {
  let payload = {};
  try {
    payload = event.data ? event.data.json() : {};
  } catch {
    payload = {};
  }

  const title = typeof payload.title === "string" ? payload.title : "Service Centre admin";
  const body = typeof payload.body === "string" ? payload.body : "A new admin update is available.";
  const tag = typeof payload.tag === "string" ? payload.tag : "service-centre-admin-update";
  const requestedUrl = typeof payload.url === "string" ? payload.url : "/admin/dashboard";
  const target = new URL(requestedUrl, self.location.origin);
  const safeUrl = target.origin === self.location.origin ? target.href : `${self.location.origin}/admin/dashboard`;

  event.waitUntil(
    self.registration.showNotification(title, {
      body,
      icon: "/brand/service-centre-symbol-transparent-v2.png",
      badge: "/brand/service-centre-symbol-transparent-v2.png",
      tag,
      renotify: false,
      data: { url: safeUrl }
    })
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const targetUrl = event.notification.data?.url || `${self.location.origin}/admin/dashboard`;

  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then(async (windowClients) => {
      for (const client of windowClients) {
        if ("navigate" in client) await client.navigate(targetUrl);
        if ("focus" in client) return client.focus();
      }
      return clients.openWindow(targetUrl);
    })
  );
});
