import { Router } from "express";
import notificationController from "../controllers/notificationController";
import { authMiddleware } from "../middlewares/authMiddleware";

const router = Router();

router.post("/", authMiddleware, notificationController.createNotification);

router.get("/", authMiddleware, notificationController.getNotifications);

router.patch("/read-all", authMiddleware, notificationController.markAllAsRead);

router.patch("/:id/read", authMiddleware, notificationController.markAsRead);

router.delete("/", authMiddleware, notificationController.clearNotifications);

export default router;
