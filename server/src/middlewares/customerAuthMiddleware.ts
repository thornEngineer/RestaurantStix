import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

import prisma from "../config/prisma";
import { CustomerJwtPayload } from "../types/customerJwtInterface";

export const customerAuthMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const header = req.headers.authorization;

    if (!header?.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const token = header.split(" ")[1]!;

    const decoded = jwt.verify(
      token,
      process.env.JWT_CUSTOMER_ACCESS_SECRET!,
    ) as CustomerJwtPayload;

    const session = await prisma.customerSession.findUnique({
      where: {
        id: decoded.sessionId,
      },
      include: {
        customer: true,
      },
    });

    if (!session) {
      return res.status(401).json({
        success: false,
        message: "Session expired",
      });
    }

    if (session.expiresAt < new Date()) {
      return res.status(401).json({
        success: false,
        message: "Session expired",
      });
    }

    if (session.customer.id !== decoded.customerId) {
      return res.status(401).json({
        success: false,
        message: "Invalid session",
      });
    }

    (req as any).customer = decoded;

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid token",
    });
  }
};
