import { Router } from "express";

import { authMiddleware } from "../middlewares/authMiddleware";
import settingsController from "../controllers/SettingsController";

const router = Router();

router.get("/", authMiddleware, settingsController.getSettings);

router.patch("/", authMiddleware, settingsController.updateSettings);

export default router;
