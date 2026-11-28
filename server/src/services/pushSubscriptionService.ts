import prisma from "../config/prisma";
import { PushSubscriptionDto } from "../types/pushSubscriptionTypes";

class PushSubscriptionService {
  async subscribe(userId: string, data: PushSubscriptionDto) {
    return prisma.pushSubscription.upsert({
      where: {
        endpoint: data.endpoint,
      },

      update: {
        userId,
        p256dh: data.keys.p256dh,
        auth: data.keys.auth,
      },

      create: {
        userId,
        endpoint: data.endpoint,
        p256dh: data.keys.p256dh,
        auth: data.keys.auth,
      },
    });
  }

  async unsubscribe(userId: string, endpoint: string) {
    return prisma.pushSubscription.deleteMany({
      where: {
        userId,
        endpoint,
      },
    });
  }
}

export default new PushSubscriptionService();
