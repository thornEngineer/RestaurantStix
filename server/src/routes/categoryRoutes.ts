import { Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware";
import categoryController from "../controllers/categoryController";
import { roleMiddleware } from "../middlewares/roleMiddleware";

const router = Router();

router.post(
  "/",
  authMiddleware,
  roleMiddleware("ADMIN", "MANAGER"),
  categoryController.createCategory,
);
router.get("/", authMiddleware, categoryController.getCategories);

router.get("/all", authMiddleware, categoryController.getAllCategories);
router.get("/:categoryId", authMiddleware, categoryController.getCategoryById);
router.put(
  "/:categoryId",
  authMiddleware,
  roleMiddleware("ADMIN", "MANAGER"),
  categoryController.updateCategory,
);
router.put(
  "/:categoryId/image",
  authMiddleware,
  roleMiddleware("ADMIN", "MANAGER"),
  categoryController.uploadCategoryImage,
);
router.delete(
  "/:categoryId",
  authMiddleware,
  roleMiddleware("ADMIN", "MANAGER"),
  categoryController.deleteCategory,
);

export default router;
