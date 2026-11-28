import webpush from "web-push";
import prisma from "../config/prisma";

webpush.setVapidDetails(
  process.env.VAPID_SUBJECT!,
  process.env.VAPID_PUBLIC_KEY!,
  process.env.VAPID_PRIVATE_KEY!,
);

class PushNotificationService {
  async sendPushNotification(
    userId: string,
    title: string,
    description: string,
    link?: string,
  ) {
    const subscriptions = await prisma.pushSubscription.findMany({
      where: {
        userId,
      },
    });

    const payload = JSON.stringify({
      title,
      description,
      link,
    });

    for (const subscription of subscriptions) {
      try {
        await webpush.sendNotification(
          {
            endpoint: subscription.endpoint,
            keys: {
              p256dh: subscription.p256dh,
              auth: subscription.auth,
            },
          },
          payload,
        );
      } catch (error: any) {
        console.error("Push notification error:", error);

        if (error.statusCode === 404 || error.statusCode === 410) {
          await prisma.pushSubscription.delete({
            where: {
              id: subscription.id,
            },
          });
        }
      }
    }
  }
}

export default new PushNotificationService();
