import { Router } from "express";

import customerAuthController from "../controllers/customerAuthController";
import { customerAuthMiddleware } from "../middlewares/customerAuthMiddleware";

const router = Router();

router.post("/register", customerAuthController.register);

router.post("/login", customerAuthController.login);

router.post("/logout", customerAuthMiddleware, customerAuthController.logout);

router.post("/refresh", customerAuthController.refreshToken);

export default router;
