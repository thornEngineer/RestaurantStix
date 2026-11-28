import { Router } from "express";
import pushSubscriptionController from "../controllers/pushSubscriptionController";
import { authMiddleware } from "../middlewares/authMiddleware";

const router = Router();

router.post("/subscribe", authMiddleware, pushSubscriptionController.subscribe);

router.delete(
  "/unsubscribe",
  authMiddleware,
  pushSubscriptionController.unsubscribe,
);

export default router;
