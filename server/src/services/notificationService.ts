import prisma from "../config/prisma";
import { CreateNotificationData } from "../types/notificationTypes";
import { formatNotificationTime } from "../utils/formatNotificationTime";
import { getIO } from "../utils/socket";

class NotificationService {
  async createNotification(data: CreateNotificationData) {
    const notification = await prisma.notification.create({
      data: {
        title: data.title,
        description: data.description,
        link: data.link,
        userId: data.userId,
      },
    });

    const formattedNotification = {
      id: notification.id,
      title: notification.title,
      description: notification.description,
      time: formatNotificationTime(notification.createdAt),
      link: notification.link,
      isRead: notification.isRead,
    };

    getIO().to(data.userId).emit("notification", formattedNotification);

    return formattedNotification;
  }

  async getNotifications(userId: string) {
    const notifications = await prisma.notification.findMany({
      where: {
        userId,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return notifications.map((notification) => ({
      id: notification.id,
      title: notification.title,
      description: notification.description,
      time: formatNotificationTime(notification.createdAt),
      link: notification.link,
      isRead: notification.isRead,
    }));
  }

  async markAsRead(notificationId: string, userId: string) {
    const notification = await prisma.notification.update({
      where: {
        id: notificationId,
        userId,
      },
      data: {
        isRead: true,
      },
    });

    return {
      id: notification.id,
      title: notification.title,
      description: notification.description,
      time: formatNotificationTime(notification.createdAt),
      link: notification.link,
      isRead: notification.isRead,
    };
  }

  async markAllAsRead(userId: string) {
    return prisma.notification.updateMany({
      where: {
        userId,
        isRead: false,
      },
      data: {
        isRead: true,
      },
    });
  }

  async clearNotifications(userId: string) {
    return prisma.notification.deleteMany({
      where: {
        userId,
      },
    });
  }
}

export default new NotificationService();
