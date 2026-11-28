import api from "../../../api/interceptor";

const VAPID_PUBLIC_KEY = import.meta.env.VITE_VAPID_PUBLIC_KEY;

const urlBase64ToUint8Array = (base64String: string) => {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);

  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");

  const rawData = window.atob(base64);

  return Uint8Array.from([...rawData].map((char) => char.charCodeAt(0)));
};

export const subscribeToPushNotifications = async () => {
  if (!("Notification" in window)) {
    throw new Error("Notifications are not supported");
  }

  if (!("serviceWorker" in navigator)) {
    throw new Error("Service Worker is not supported");
  }

  if (!VAPID_PUBLIC_KEY) {
    throw new Error("VAPID public key is not configured");
  }

  const permission = await Notification.requestPermission();

  if (permission !== "granted") {
    throw new Error("Notification permission was not granted");
  }

  const registration = await navigator.serviceWorker.ready;

  let subscription = await registration.pushManager.getSubscription();

  if (!subscription) {
    subscription = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY),
    });
  }

  const subscriptionJson = subscription.toJSON();

  await api.post("/notifications/push/subscribe", {
    endpoint: subscriptionJson.endpoint,
    keys: {
      p256dh: subscriptionJson.keys?.p256dh,
      auth: subscriptionJson.keys?.auth,
    },
  });

  return subscription;
};

export const unsubscribeFromPushNotifications = async () => {
  const registration = await navigator.serviceWorker.ready;

  const subscription = await registration.pushManager.getSubscription();

  if (!subscription) {
    return;
  }

  await api.delete("/notifications/push/unsubscribe", {
    data: {
      endpoint: subscription.endpoint,
    },
  });

  await subscription.unsubscribe();
};
