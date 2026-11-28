import { NextFunction, Request, Response } from "express";

import customerAuthService from "../services/customerAuthService";

class CustomerAuthController {
  async register(req: Request, res: Response, next: NextFunction) {
    try {
      const userAgent = req.get("user-agent");
      const ipAddress = req.ip;

      const result = await customerAuthService.register(
        req.body,
        userAgent,
        ipAddress,
      );

      res.status(201).json({
        success: true,
        ...result,
      });
    } catch (error) {
      next(error);
    }
  }

  async login(req: Request, res: Response, next: NextFunction) {
    try {
      const userAgent = req.get("user-agent");
      const ipAddress = req.ip;

      const result = await customerAuthService.login(
        req.body,
        userAgent,
        ipAddress,
      );

      res.status(200).json({
        success: true,
        ...result,
      });
    } catch (error) {
      next(error);
    }
  }

  async logout(req: Request, res: Response, next: NextFunction) {
    try {
      const customer = (req as any).customer;

      if (!customer) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized",
        });
      }

      const result = await customerAuthService.logout(
        customer.customerId,
        customer.sessionId,
      );

      res.status(200).json({
        success: true,
        ...result,
      });
    } catch (error) {
      next(error);
    }
  }

  async refreshToken(req: Request, res: Response, next: NextFunction) {
    try {
      const { refreshToken } = req.body;

      const result = await customerAuthService.refreshToken(refreshToken);

      res.status(200).json({
        success: true,
        ...result,
      });
    } catch (error) {
      next(error);
    }
  }
}

export default new CustomerAuthController();
