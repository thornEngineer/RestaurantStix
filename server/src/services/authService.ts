import crypto from "crypto";
import bcrypt from "bcrypt";
import QRCode from "qrcode";
import prisma from "../config/prisma";
import { LoginUserDto, RegisterUserDto } from "../types/authTypes";
import { generateRefreshToken, generateAccessToken } from "../utils/JWTToken";
import { ErrorHandler } from "../middlewares/errorMiddlewares";
import { resetPasswordTemplate } from "../templates/resetPasswordTemplate";
import { sendEmail } from "../utils/sendEmail";
import jwt from "jsonwebtoken";
import { JwtPayload } from "../types/jwtInterface";
import {
  generateTwoFactorSecret,
  verifyTwoFactorCode,
} from "../utils/twoFactor";
import notificationService from "./notificationService";

class AuthService {
  private generateTwoFactorLoginToken(userId: string) {
    return jwt.sign(
      {
        userId,
        purpose: "2fa-login",
      },
      process.env.JWT_2FA_SECRET!,
      {
        expiresIn: "5m",
      },
    );
  }

  private async checkSuspiciousLogin(
    userId: string,
    userAgent?: string,
    ipAddress?: string,
  ) {
    const existingSessions = await prisma.session.findMany({
      where: {
        userId,
        expiresAt: {
          gt: new Date(),
        },
      },
    });

    return (
      existingSessions.length > 0 &&
      !existingSessions.some(
        (session) =>
          session.userAgent === userAgent && session.ipAddress === ipAddress,
      )
    );
  }

  private async createSuspiciousLoginNotification(
    userId: string,
    userAgent?: string,
    ipAddress?: string,
  ) {
    await notificationService.createNotification({
      userId,
      title: "Suspicious login detected",
      description: `A new login was detected from ${
        userAgent || "unknown device"
      } at IP ${ipAddress || "unknown IP"}.`,
      link: "/dashboard/settings",
    });
  }

  async register(
    data: RegisterUserDto,
    userAgent?: string,
    ipAddress?: string,
  ) {
    const existingUser = await prisma.user.findUnique({
      where: {
        email: data.email,
      },
    });

    if (existingUser) {
      throw new ErrorHandler("User already exists", 409);
    }

    if (!data.email.includes("@")) {
      throw new ErrorHandler("Invalid email", 400);
    }

    if (data.password.length < 8) {
      throw new ErrorHandler("Password have minimum 8 characters", 400);
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = await prisma.user.create({
      data: {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        password: hashedPassword,
        passwordChangedAt: new Date(),
      },
    });

    const sessionId = crypto.randomUUID();

    const refreshToken = generateRefreshToken({
      userId: user.id,
      role: user.role,
      sessionId,
    });

    const accessToken = generateAccessToken({
      userId: user.id,
      role: user.role,
      sessionId,
    });

    await prisma.session.create({
      data: {
        id: sessionId,
        userId: user.id,
        refreshToken,
        userAgent,
        ipAddress,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      },
    });

    await prisma.user.update({
      where: {
        id: user.id,
      },
      data: {
        lastLogin: new Date(),
      },
    });

    return {
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
        lastLogin: new Date(),
      },
      accessToken,
      refreshToken,
    };
  }

  async login(data: LoginUserDto, userAgent?: string, ipAddress?: string) {
    if (!data.email.includes("@")) {
      throw new ErrorHandler("Invalid email", 400);
    }

    if (data.password.length < 8) {
      throw new ErrorHandler("Password have minimum 8 characters", 400);
    }

    const user = await prisma.user.findUnique({
      where: {
        email: data.email,
      },
      include: {
        settings: true,
      },
    });

    if (!user) {
      throw new ErrorHandler("User not found.", 404);
    }

    const isPasswordValid = await bcrypt.compare(data.password, user.password);

    if (!isPasswordValid) {
      throw new ErrorHandler("Invalid password", 401);
    }

    if (
      user.settings?.passwordExpiration &&
      (!user.passwordChangedAt ||
        Date.now() - user.passwordChangedAt.getTime() >
          90 * 24 * 60 * 60 * 1000)
    ) {
      throw new ErrorHandler(
        "Password expired. Please change your password.",
        403,
      );
    }
    if (user.settings?.twoFactor) {
      const twoFactorToken = this.generateTwoFactorLoginToken(user.id);

      return {
        requiresTwoFactor: true,
        twoFactorToken,
      };
    }

    const isSuspiciousLogin = await this.checkSuspiciousLogin(
      user.id,
      userAgent,
      ipAddress,
    );

    const sessionId = crypto.randomUUID();

    const refreshToken = generateRefreshToken({
      userId: user.id,
      role: user.role,
      sessionId,
    });

    const accessToken = generateAccessToken({
      userId: user.id,
      role: user.role,
      sessionId,
    });

    await prisma.session.create({
      data: {
        id: sessionId,
        userId: user.id,
        refreshToken,
        userAgent,
        ipAddress,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      },
    });
    if (isSuspiciousLogin && (user.settings?.suspiciousLoginAlerts ?? true)) {
      await this.createSuspiciousLoginNotification(
        user.id,
        userAgent,
        ipAddress,
      );
    }

    const lastLogin = new Date();

    await prisma.user.update({
      where: {
        id: user.id,
      },
      data: {
        lastLogin,
      },
    });

    return {
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        avatar: user.avatar,
        role: user.role,
        createdAt: user.createdAt,
        lastLogin,
      },
      accessToken,
      refreshToken,
    };
  }

  async logout(userId: string, sessionId: string) {
    const session = await prisma.session.findFirst({
      where: {
        id: sessionId,
        userId,
      },
    });

    if (!session) {
      throw new ErrorHandler("Session not found", 404);
    }

    await prisma.session.delete({
      where: {
        id: session.id,
      },
    });

    return {
      message: "Logout successful",
    };
  }

  async refreshToken(refreshToken: string) {
    if (!refreshToken) {
      throw new ErrorHandler("Refresh token is required", 401);
    }

    const decoded = jwt.verify(
      refreshToken,
      process.env.JWT_REFRESH_SECRET!,
    ) as JwtPayload;

    const session = await prisma.session.findUnique({
      where: {
        id: decoded.sessionId,
      },
      include: {
        user: true,
      },
    });

    if (!session) {
      throw new ErrorHandler("Session not found", 401);
    }

    if (session.refreshToken !== refreshToken) {
      throw new ErrorHandler("Invalid refresh token", 401);
    }

    if (session.expiresAt < new Date()) {
      await prisma.session.delete({
        where: {
          id: session.id,
        },
      });

      throw new ErrorHandler("Session expired", 401);
    }

    if (session.user.id !== decoded.userId) {
      throw new ErrorHandler("Invalid session", 401);
    }

    const newRefreshToken = generateRefreshToken({
      userId: session.user.id,
      role: session.user.role,
      sessionId: session.id,
    });

    const newAccessToken = generateAccessToken({
      userId: session.user.id,
      role: session.user.role,
      sessionId: session.id,
    });

    await prisma.session.update({
      where: {
        id: session.id,
      },
      data: {
        refreshToken: newRefreshToken,
        lastUsedAt: new Date(),
      },
    });

    return {
      accessToken: newAccessToken,
      refreshToken: newRefreshToken,
    };
  }

  async forgotPassword(email: string) {
    const user = await prisma.user.findUnique({
      where: {
        email,
      },
    });

    if (!user) {
      throw new ErrorHandler("User not found.", 404);
    }

    const resetToken = crypto.randomBytes(32).toString("hex");

    const resetPasswordExpire = new Date(Date.now() + 15 * 60 * 1000);

    await prisma.user.update({
      where: {
        id: user.id,
      },
      data: {
        resetPasswordToken: resetToken,
        resetPasswordExpire,
      },
    });

    const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;

    const html = resetPasswordTemplate(user.firstName, resetUrl);

    await sendEmail(user.email, "Reset Password", html);

    return {
      message: "Password reset link sent successfully",
    };
  }

  async resetPassword(token: string, password: string) {
    const user = await prisma.user.findFirst({
      where: {
        resetPasswordToken: token,
      },
    });

    if (!user) {
      throw new ErrorHandler("Invalid token", 400);
    }

    if (!user.resetPasswordExpire || user.resetPasswordExpire < new Date()) {
      throw new ErrorHandler("Token expired", 400);
    }

    if (password.length < 8) {
      throw new ErrorHandler("Password have minimum 8 characters", 400);
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await prisma.$transaction(async (tx) => {
      await tx.user.update({
        where: {
          id: user.id,
        },
        data: {
          password: hashedPassword,
          passwordChangedAt: new Date(),
          resetPasswordToken: null,
          resetPasswordExpire: null,
        },
      });

      await tx.session.deleteMany({
        where: {
          userId: user.id,
        },
      });
    });

    return {
      message: "Password reset successfully",
    };
  }

  async setupTwoFactor(userId: string) {
    const user = await prisma.user.findUnique({
      where: {
        id: userId,
      },
      include: {
        twoFactorAuth: true,
      },
    });

    if (!user) {
      throw new ErrorHandler("User not found.", 404);
    }

    if (user.twoFactorAuth?.isEnabled) {
      throw new ErrorHandler(
        "Two-factor authentication is already enabled",
        400,
      );
    }

    const secret = generateTwoFactorSecret();

    const otpAuthUrl = `otpauth://totp/Restaurant%20CRM:${encodeURIComponent(
      user.email,
    )}?secret=${secret}&issuer=Restaurant%20CRM`;

    const qrCode = await QRCode.toDataURL(otpAuthUrl);

    await prisma.twoFactorAuth.upsert({
      where: {
        userId,
      },
      update: {
        secret,
        isEnabled: false,
      },
      create: {
        userId,
        secret,
        isEnabled: false,
        recoveryCodes: [],
      },
    });

    return {
      secret,
      qrCode,
    };
  }

  async verifyTwoFactor(userId: string, code: string) {
    const twoFactorAuth = await prisma.twoFactorAuth.findUnique({
      where: {
        userId,
      },
    });

    if (!twoFactorAuth) {
      throw new ErrorHandler(
        "Two-factor authentication is not configured",
        400,
      );
    }

    if (twoFactorAuth.isEnabled) {
      throw new ErrorHandler(
        "Two-factor authentication is already enabled",
        400,
      );
    }

    if (!/^\d{6}$/.test(code)) {
      throw new ErrorHandler("Invalid two-factor authentication code", 400);
    }

    const isValid = await verifyTwoFactorCode(twoFactorAuth.secret, code);

    if (!isValid) {
      throw new ErrorHandler("Invalid two-factor authentication code", 401);
    }

    await prisma.twoFactorAuth.update({
      where: {
        userId,
      },
      data: {
        isEnabled: true,
      },
    });

    await prisma.userSettings.update({
      where: {
        userId,
      },
      data: {
        twoFactor: true,
      },
    });

    return {
      message: "Two-factor authentication enabled successfully",
    };
  }

  async disableTwoFactor(userId: string, code: string) {
    if (!/^\d{6}$/.test(code)) {
      throw new ErrorHandler("Invalid two-factor authentication code", 400);
    }

    const twoFactor = await prisma.twoFactorAuth.findUnique({
      where: {
        userId,
      },
    });

    if (!twoFactor) {
      throw new ErrorHandler(
        "Two-factor authentication is not configured",
        400,
      );
    }

    if (!twoFactor.isEnabled) {
      throw new ErrorHandler(
        "Two-factor authentication is already disabled",
        400,
      );
    }

    const isValid = await verifyTwoFactorCode(twoFactor.secret, code);

    if (!isValid) {
      throw new ErrorHandler("Invalid two-factor authentication code", 401);
    }

    await prisma.twoFactorAuth.update({
      where: {
        userId,
      },
      data: {
        isEnabled: false,
      },
    });

    await prisma.userSettings.update({
      where: {
        userId,
      },
      data: {
        twoFactor: false,
      },
    });

    return {
      message: "Two-factor authentication disabled successfully",
    };
  }

  async verifyTwoFactorLogin(
    twoFactorToken: string,
    code: string,
    userAgent?: string,
    ipAddress?: string,
  ) {
    if (!twoFactorToken) {
      throw new ErrorHandler("Two-factor token is required", 401);
    }

    if (!code || !/^\d{6}$/.test(code)) {
      throw new ErrorHandler("Invalid two-factor authentication code", 400);
    }

    let decoded: {
      userId: string;
      purpose: string;
    };

    try {
      decoded = jwt.verify(
        twoFactorToken,
        process.env.JWT_2FA_SECRET!,
      ) as typeof decoded;
    } catch {
      throw new ErrorHandler("Invalid or expired two-factor token", 401);
    }

    if (decoded.purpose !== "2fa-login") {
      throw new ErrorHandler("Invalid two-factor token", 401);
    }

    const user = await prisma.user.findUnique({
      where: {
        id: decoded.userId,
      },
      include: {
        settings: true,
        twoFactorAuth: true,
      },
    });

    if (!user) {
      throw new ErrorHandler("User not found", 404);
    }

    if (!user.settings?.twoFactor || !user.twoFactorAuth?.isEnabled) {
      throw new ErrorHandler("Two-factor authentication is not enabled", 400);
    }

    const isValid = await verifyTwoFactorCode(user.twoFactorAuth.secret, code);

    if (!isValid) {
      throw new ErrorHandler("Invalid two-factor authentication code", 401);
    }

    const sessionId = crypto.randomUUID();

    const isSuspiciousLogin = await this.checkSuspiciousLogin(
      user.id,
      userAgent,
      ipAddress,
    );

    const refreshToken = generateRefreshToken({
      userId: user.id,
      role: user.role,
      sessionId,
    });

    const accessToken = generateAccessToken({
      userId: user.id,
      role: user.role,
      sessionId,
    });

    await prisma.session.create({
      data: {
        id: sessionId,
        userId: user.id,
        refreshToken,
        userAgent,
        ipAddress,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      },
    });

    if (isSuspiciousLogin && (user.settings?.suspiciousLoginAlerts ?? true)) {
      await this.createSuspiciousLoginNotification(
        user.id,
        userAgent,
        ipAddress,
      );
    }

    const lastLogin = new Date();

    await prisma.user.update({
      where: {
        id: user.id,
      },
      data: {
        lastLogin,
      },
    });

    return {
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        avatar: user.avatar,
        role: user.role,
        createdAt: user.createdAt,
        lastLogin,
      },
      accessToken,
      refreshToken,
    };
  }

  async getSessions(userId: string, currentSessionId: string) {
    const sessions = await prisma.session.findMany({
      where: {
        userId,
        expiresAt: {
          gt: new Date(),
        },
      },
      select: {
        id: true,
        createdAt: true,
        updatedAt: true,
        userAgent: true,
        ipAddress: true,
        lastUsedAt: true,
        expiresAt: true,
      },
      orderBy: {
        lastUsedAt: "desc",
      },
    });

    return sessions.map((session) => ({
      ...session,
      isCurrent: session.id === currentSessionId,
    }));
  }

  async logoutOtherSessions(userId: string, currentSessionId: string) {
    await prisma.session.deleteMany({
      where: {
        userId,
        id: {
          not: currentSessionId,
        },
      },
    });

    return {
      message: "Other sessions logged out successfully",
    };
  }
}

export default new AuthService();
