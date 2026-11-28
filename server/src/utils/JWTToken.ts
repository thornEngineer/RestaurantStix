import { CustomerJwtPayload } from "../types/customerJwtInterface";
import { JwtPayload } from "../types/jwtInterface";
import jwt, { SignOptions } from "jsonwebtoken";

export const generateAccessToken = (payload: JwtPayload): string => {
  return jwt.sign(payload, process.env.JWT_ACCESS_SECRET!, {
    expiresIn: process.env.JWT_ACCESS_EXPIRES_IN as SignOptions["expiresIn"],
  });
};

export const generateRefreshToken = (payload: JwtPayload): string => {
  return jwt.sign(payload, process.env.JWT_REFRESH_SECRET!, {
    expiresIn: process.env.JWT_REFRESH_EXPIRES_IN as SignOptions["expiresIn"],
  });
};

export const generateCustomerAccessToken = (
  payload: CustomerJwtPayload,
): string => {
  return jwt.sign(payload, process.env.JWT_CUSTOMER_ACCESS_SECRET!, {
    expiresIn: process.env
      .JWT_CUSTOMER_ACCESS_EXPIRES_IN as SignOptions["expiresIn"],
  });
};

export const generateCustomerRefreshToken = (
  payload: CustomerJwtPayload,
): string => {
  return jwt.sign(payload, process.env.JWT_CUSTOMER_REFRESH_SECRET!, {
    expiresIn: process.env
      .JWT_CUSTOMER_REFRESH_EXPIRES_IN as SignOptions["expiresIn"],
  });
};
