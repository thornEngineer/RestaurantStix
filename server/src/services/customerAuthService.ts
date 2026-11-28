import crypto from "crypto";
import bcrypt from "bcrypt";

import prisma from "../config/prisma";
import { ErrorHandler } from "../middlewares/errorMiddlewares";

import {
  generateCustomerAccessToken,
  generateCustomerRefreshToken,
} from "../utils/JWTToken";

import { CustomerJwtPayload } from "../types/customerJwtInterface";

import jwt from "jsonwebtoken";
import { LoginCustomerDto, RegisterCustomerDto } from "../types/authTypes";

class CustomerAuthService {
  async register(
    data: RegisterCustomerDto,
    userAgent?: string,
    ipAddress?: string,
  ) {
    const existingCustomer = await prisma.customer.findUnique({
      where: {
        email: data.email,
      },
    });

    if (existingCustomer) {
      throw new ErrorHandler("Customer already exists", 409);
    }

    if (!data.email.includes("@")) {
      throw new ErrorHandler("Invalid email", 400);
    }

    if (data.password.length < 8) {
      throw new ErrorHandler("Password have minimum 8 characters", 400);
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const customer = await prisma.customer.create({
      data: {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        password: hashedPassword,
      },
    });

    const sessionId = crypto.randomUUID();

    const refreshToken = generateCustomerRefreshToken({
      customerId: customer.id,
      sessionId,
    });

    const accessToken = generateCustomerAccessToken({
      customerId: customer.id,
      sessionId,
    });

    await prisma.customerSession.create({
      data: {
        id: sessionId,
        customerId: customer.id,
        refreshToken,
        userAgent,
        ipAddress,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      },
    });

    const lastLogin = new Date();

    await prisma.customer.update({
      where: {
        id: customer.id,
      },
      data: {
        lastLogin,
      },
    });

    return {
      customer: {
        id: customer.id,
        firstName: customer.firstName,
        lastName: customer.lastName,
        email: customer.email,
        createdAt: customer.createdAt,
        lastLogin,
      },
      accessToken,
      refreshToken,
    };
  }

  async login(data: LoginCustomerDto, userAgent?: string, ipAddress?: string) {
    if (!data.email.includes("@")) {
      throw new ErrorHandler("Invalid email", 400);
    }

    if (data.password.length < 8) {
      throw new ErrorHandler("Password have minimum 8 characters", 400);
    }

    const customer = await prisma.customer.findUnique({
      where: {
        email: data.email,
      },
    });

    if (!customer) {
      throw new ErrorHandler("Customer not found.", 404);
    }

    const isPasswordValid = await bcrypt.compare(
      data.password,
      customer.password,
    );

    if (!isPasswordValid) {
      throw new ErrorHandler("Invalid password", 401);
    }

    const sessionId = crypto.randomUUID();

    const refreshToken = generateCustomerRefreshToken({
      customerId: customer.id,
      sessionId,
    });

    const accessToken = generateCustomerAccessToken({
      customerId: customer.id,
      sessionId,
    });

    await prisma.customerSession.create({
      data: {
        id: sessionId,
        customerId: customer.id,
        refreshToken,
        userAgent,
        ipAddress,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      },
    });

    const lastLogin = new Date();

    await prisma.customer.update({
      where: {
        id: customer.id,
      },
      data: {
        lastLogin,
      },
    });

    return {
      customer: {
        id: customer.id,
        firstName: customer.firstName,
        lastName: customer.lastName,
        email: customer.email,
        createdAt: customer.createdAt,
        lastLogin,
      },
      accessToken,
      refreshToken,
    };
  }

  async logout(customerId: string, sessionId: string) {
    const session = await prisma.customerSession.findFirst({
      where: {
        id: sessionId,
        customerId,
      },
    });

    if (!session) {
      throw new ErrorHandler("Session not found", 404);
    }

    await prisma.customerSession.delete({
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

    let decoded: CustomerJwtPayload;

    try {
      decoded = jwt.verify(
        refreshToken,
        process.env.JWT_CUSTOMER_REFRESH_SECRET!,
      ) as CustomerJwtPayload;
    } catch {
      throw new ErrorHandler("Invalid or expired refresh token", 401);
    }

    const session = await prisma.customerSession.findUnique({
      where: {
        id: decoded.sessionId,
      },
      include: {
        customer: true,
      },
    });

    if (!session) {
      throw new ErrorHandler("Session not found", 401);
    }

    if (session.refreshToken !== refreshToken) {
      throw new ErrorHandler("Invalid refresh token", 401);
    }

    if (session.expiresAt < new Date()) {
      await prisma.customerSession.delete({
        where: {
          id: session.id,
        },
      });

      throw new ErrorHandler("Session expired", 401);
    }

    if (session.customer.id !== decoded.customerId) {
      throw new ErrorHandler("Invalid session", 401);
    }

    const newRefreshToken = generateCustomerRefreshToken({
      customerId: session.customer.id,
      sessionId: session.id,
    });

    const newAccessToken = generateCustomerAccessToken({
      customerId: session.customer.id,
      sessionId: session.id,
    });

    await prisma.customerSession.update({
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
}

export default new CustomerAuthService();
