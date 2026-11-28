import { Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware";
import restaurantTableController from "../controllers/restaurantTableController";
import { roleMiddleware } from "../middlewares/roleMiddleware";

const router = Router();

router.post(
  "/",
  authMiddleware,
  roleMiddleware("ADMIN", "MANAGER"),
  restaurantTableController.createRestaurantTable,
);

router.get("/all", restaurantTableController.getAllAvailableRestaurantTables);
router.get("/", authMiddleware, restaurantTableController.getRestaurantTables);
router.get(
  "/:tableId",
  authMiddleware,
  restaurantTableController.getRestaurantTableById,
);
router.put(
  "/:tableId",
  authMiddleware,
  roleMiddleware("ADMIN", "MANAGER"),
  restaurantTableController.updateRestaurantTable,
);

router.put(
  "/:tableId/image",
  authMiddleware,
  roleMiddleware("ADMIN", "MANAGER"),
  restaurantTableController.uploadRestaurantTableImage,
);

router.delete(
  "/:tableId",
  authMiddleware,
  roleMiddleware("ADMIN", "MANAGER"),
  restaurantTableController.deleteRestaurantTable,
);

export default router;
