import { Router } from "express";
import authController from "../controllers/authController";
import { authMiddleware } from "../middlewares/authMiddleware";

const router = Router();

router.post("/register", authController.register);

router.post("/login", authController.login);

router.post("/logout", authMiddleware, authController.logout);

router.post("/refresh", authController.refreshToken);

router.post("/forgot-password", authController.forgotPassword);

router.post("/reset-password/:token", authController.resetPassword);

router.post("/2fa/setup", authMiddleware, authController.setupTwoFactor);

router.post("/2fa/verify", authMiddleware, authController.verifyTwoFactor);

router.post("/2fa/disable", authMiddleware, authController.disableTwoFactor);

router.post("/2fa/login/verify", authController.verifyTwoFactorLogin);

router.get("/sessions", authMiddleware, authController.getSessions);

router.delete("/sessions", authMiddleware, authController.logoutOtherSessions);

export default router;
