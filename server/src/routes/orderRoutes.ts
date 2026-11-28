import { Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware";
import { roleMiddleware } from "../middlewares/roleMiddleware";
import orderController from "../controllers/orderController";

const router = Router();

router.post(
  "/",
  authMiddleware,
  roleMiddleware("ADMIN", "MANAGER", "WAITER"),
  orderController.createOrder,
);

router.get(
  "/",
  authMiddleware,
  roleMiddleware("ADMIN", "MANAGER"),
  orderController.getOrders,
);

router.get(
  "/:orderId",
  authMiddleware,
  roleMiddleware("ADMIN", "MANAGER"),
  orderController.getOrderById,
);

router.put(
  "/:orderId",
  authMiddleware,
  roleMiddleware("ADMIN", "MANAGER", "WAITER"),
  orderController.updateOrder,
);

router.delete(
  "/:orderId",
  authMiddleware,
  roleMiddleware("ADMIN", "MANAGER"),
  orderController.deleteOrder,
);

export default router;
