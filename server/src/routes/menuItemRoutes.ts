import { Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware";
import menuItemController from "../controllers/menuItemController";
import { roleMiddleware } from "../middlewares/roleMiddleware";

const router = Router();

router.post(
  "/",
  authMiddleware,
  roleMiddleware("ADMIN", "MANAGER"),
  menuItemController.createMenuItem,
);
router.get(
  "/all",
  authMiddleware,
  roleMiddleware("ADMIN", "MANAGER", "WAITER"),
  menuItemController.getAllMenuItems,
);

router.get("/", authMiddleware, menuItemController.getMenuItems);
router.get("/:menuItemId", authMiddleware, menuItemController.getMenuItemById);
router.put(
  "/:menuItemId",
  authMiddleware,
  roleMiddleware("ADMIN", "MANAGER"),
  menuItemController.updateMenuItem,
);

router.put(
  "/:menuItemId/image",
  authMiddleware,
  roleMiddleware("ADMIN", "MANAGER"),
  menuItemController.uploadMenuItemImage,
);
router.delete(
  "/:menuItemId",
  authMiddleware,
  roleMiddleware("ADMIN", "MANAGER"),
  menuItemController.deleteMenuItem,
);

export default router;
