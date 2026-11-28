import { Request, Response } from "express";
import pushSubscriptionService from "../services/pushSubscriptionService";

class PushSubscriptionController {
  async subscribe(req: Request, res: Response) {
    const userId = (req as any).user.userId;

    const subscription = await pushSubscriptionService.subscribe(
      userId,
      req.body,
    );

    res.status(201).json({
      message: "Push subscription created successfully",
      subscription,
    });
  }

  async unsubscribe(req: Request, res: Response) {
    const userId = (req as any).user.userId;

    await pushSubscriptionService.unsubscribe(userId, req.body.endpoint);

    res.status(200).json({
      message: "Push subscription removed successfully",
    });
  }
}

export default new PushSubscriptionController();
