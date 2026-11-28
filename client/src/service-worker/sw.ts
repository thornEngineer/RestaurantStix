const sw = self as unknown as ServiceWorkerGlobalScope;

sw.addEventListener("push", (event) => {
  if (!event.data) {
    return;
  }

  const data = event.data.json();

  event.waitUntil(
    sw.registration.showNotification(data.title, {
      body: data.description,
      icon: "/favicon.svg",
      badge: "/favicon.svg",
      data: {
        link: data.link,
      },
    }),
  );
});

sw.addEventListener("notificationclick", (event) => {
  event.notification.close();

  const link = event.notification.data?.link;

  if (!link) {
    return;
  }

  event.waitUntil(sw.clients.openWindow(link));
});
