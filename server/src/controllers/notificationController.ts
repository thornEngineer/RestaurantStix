import { Request, Response } from "express";
import notificationService from "../services/notificationService";
import { NotificationParams } from "../types/notificationTypes";

class NotificationController {
  async createNotification(req: Request, res: Response) {
    try {
      const notification = await notificationService.createNotification(
        req.body,
      );

      res.status(201).json({
        success: true,
        notification,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to create notification",
      });
    }
  }

  async getNotifications(req: Request, res: Response) {
    try {
      const userId = (req as any).user.userId;

      const notifications = await notificationService.getNotifications(userId);

      res.status(200).json({
        success: true,
        notifications,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to get notifications",
      });
    }
  }

  async markAsRead(req: Request<NotificationParams>, res: Response) {
    try {
      const { id } = req.params;
      if (!id) {
        return res.status(400).json({
          success: false,
          message: "Notification id is required",
        });
      }
      const userId = (req as any).user.userId;

      const notification = await notificationService.markAsRead(id, userId);

      res.status(200).json({
        success: true,
        notification,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to mark notification as read",
      });
    }
  }

  async markAllAsRead(req: Request, res: Response) {
    try {
      const userId = (req as any).user.userId;

      await notificationService.markAllAsRead(userId);

      res.status(200).json({
        success: true,
        message: "All notifications marked as read",
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to mark notifications as read",
      });
    }
  }

  async clearNotifications(req: Request, res: Response) {
    try {
      const userId = (req as any).user.userId;

      await notificationService.clearNotifications(userId);

      res.status(200).json({
        success: true,
        message: "Notifications cleared",
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to clear notifications",
      });
    }
  }
}

export default new NotificationController();
