import { Router } from "express";
import userController from "../controllers/userController";
import { authMiddleware } from "../middlewares/authMiddleware";
import { roleMiddleware } from "../middlewares/roleMiddleware";

const router = Router();

router.get("/me", authMiddleware, userController.getCurrentUser);

router.put("/me", authMiddleware, userController.updateCurrentUser);

router.put(
  "/me/change-password",
  authMiddleware,
  userController.changePassword,
);

router.get(
  "/",
  authMiddleware,
  roleMiddleware("ADMIN", "MANAGER"),
  userController.getUsers,
);

router.post(
  "/",
  authMiddleware,
  roleMiddleware("ADMIN", "MANAGER"),
  userController.createEmployee,
);

router.get(
  "/:userId",
  authMiddleware,
  roleMiddleware("ADMIN", "MANAGER"),
  userController.getUserById,
);
router.put(
  "/:userId",
  authMiddleware,
  roleMiddleware("ADMIN", "MANAGER"),
  userController.updateUser,
);
router.delete(
  "/:userId",
  authMiddleware,
  roleMiddleware("ADMIN", "MANAGER"),
  userController.deleteUser,
);

router.put("/:userId/avatar", authMiddleware, userController.uploadAvatar);

export default router;
