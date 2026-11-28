import { NextFunction, Request, Response } from "express";
import authService from "../services/authService";

class AuthController {
  async register(req: Request, res: Response, next: NextFunction) {
    try {
      const userAgent = req.get("user-agent");
      const ipAddress = req.ip;

      const result = await authService.register(req.body, userAgent, ipAddress);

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

      const result = await authService.login(req.body, userAgent, ipAddress);

      if ("requiresTwoFactor" in result && result.requiresTwoFactor) {
        return res.status(200).json({
          success: true,
          requiresTwoFactor: true,
          twoFactorToken: result.twoFactorToken,
        });
      }

      res.status(200).json({
        success: true,
        user: result.user,
        accessToken: result.accessToken,
        refreshToken: result.refreshToken,
      });
    } catch (error) {
      next(error);
    }
  }

  async logout(req: Request, res: Response, next: NextFunction) {
    try {
      const user = (req as any).user;

      if (!user) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized",
        });
      }

      const logout = await authService.logout(user.userId, user.sessionId);

      res.status(200).json({
        success: true,
        ...logout,
      });
    } catch (error) {
      next(error);
    }
  }

  async refreshToken(req: Request, res: Response, next: NextFunction) {
    try {
      const { refreshToken } = req.body;

      const tokens = await authService.refreshToken(refreshToken);

      res.status(200).json({
        success: true,
        ...tokens,
      });
    } catch (error) {
      next(error);
    }
  }

  async forgotPassword(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await authService.forgotPassword(req.body.email);

      res.status(200).json({
        success: true,
        ...result,
      });
    } catch (error) {
      next(error);
    }
  }

  async resetPassword(req: Request, res: Response, next: NextFunction) {
    try {
      const token = req.params.token as string;
      const { password } = req.body;

      const result = await authService.resetPassword(token, password);

      res.status(200).json({
        success: true,
        ...result,
      });
    } catch (error) {
      next(error);
    }
  }

  async setupTwoFactor(req: Request, res: Response, next: NextFunction) {
    try {
      const user = (req as any).user;

      if (!user) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized",
        });
      }

      const result = await authService.setupTwoFactor(user.userId);

      res.status(200).json({
        success: true,
        ...result,
      });
    } catch (error) {
      next(error);
    }
  }

  async verifyTwoFactor(req: Request, res: Response, next: NextFunction) {
    try {
      const user = (req as any).user;

      if (!user) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized",
        });
      }

      const { code } = req.body;

      const result = await authService.verifyTwoFactor(user.userId, code);

      res.status(200).json({
        success: true,
        ...result,
      });
    } catch (error) {
      next(error);
    }
  }

  async disableTwoFactor(req: Request, res: Response, next: NextFunction) {
    try {
      const user = (req as any).user;

      if (!user) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized",
        });
      }

      const { code } = req.body;

      const result = await authService.disableTwoFactor(user.userId, code);

      res.status(200).json({
        success: true,
        ...result,
      });
    } catch (error) {
      next(error);
    }
  }

  async verifyTwoFactorLogin(req: Request, res: Response, next: NextFunction) {
    try {
      const userAgent = req.get("user-agent");
      const ipAddress = req.ip;

      const { twoFactorToken, code } = req.body;

      const result = await authService.verifyTwoFactorLogin(
        twoFactorToken,
        code,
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

  async getSessions(req: Request, res: Response, next: NextFunction) {
    try {
      const user = (req as any).user;

      if (!user) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized",
        });
      }

      const sessions = await authService.getSessions(
        user.userId,
        user.sessionId,
      );

      res.status(200).json({
        success: true,
        sessions,
      });
    } catch (error) {
      next(error);
    }
  }

  async logoutOtherSessions(req: Request, res: Response, next: NextFunction) {
    try {
      const user = (req as any).user;

      if (!user) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized",
        });
      }

      const result = await authService.logoutOtherSessions(
        user.userId,
        user.sessionId,
      );

      res.status(200).json({
        success: true,
        ...result,
      });
    } catch (error) {
      next(error);
    }
  }
}

export default new AuthController();
