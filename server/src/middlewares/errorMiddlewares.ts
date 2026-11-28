import { NextFunction, Request, Response } from "express";
import { Prisma } from "../generated/prisma";

export class ErrorHandler extends Error {
  statusCode: number;
  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;

    Error.captureStackTrace(this, this.constructor);
  }
}

export const errorMiddleware = (
  err: Error,
  req: Request,
  res: Response,
  _next: NextFunction,
) => {
  if (err instanceof ErrorHandler) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
    });
  }
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    switch (err.code) {
      case "P2002":
        return res.status(409).json({
          success: false,
          message: "Resource already exists",
        });

      case "P2025":
        return res.status(404).json({
          success: false,
          message: "Resource not found",
        });

      default:
        return res.status(400).json({
          success: false,
          message: err.message,
        });
    }
  }

  if (err instanceof Prisma.PrismaClientValidationError) {
    return res.status(400).json({
      success: false,
      message: "Invalid request data",
    });
  }

  res.status(500).json({
    success: false,
    message: "Internal server error",
  });
};
