import { Request, Response } from "express";
import settingsService from "../services/settingsService";

class SettingsController {
  async getSettings(req: Request, res: Response) {
    try {
      const userId = (req as any).user.userId;

      const settings = await settingsService.getSettings(userId);

      res.status(200).json({
        success: true,
        settings,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to get settings",
      });
    }
  }

  async updateSettings(req: Request, res: Response) {
    try {
      const userId = (req as any).user.userId;

      const settings = await settingsService.updateSettings(userId, req.body);

      res.status(200).json({
        success: true,
        settings,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to update settings",
      });
    }
  }
}

export default new SettingsController();
