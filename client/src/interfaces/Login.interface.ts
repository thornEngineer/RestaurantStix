import type { InputHTMLAttributes } from "react";
import type { User } from "./User.interface";

export interface LoginFormData {
  email: string;
  password: string;
}

export interface LoginInputProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  name: string;
  label: string;
  error?: string;
  type: "text" | "email" | "password";
  placeholder: string;
  autoComplete?: string;
  required?: boolean;
  disabled?: boolean;
}

export interface LoginTwoFactorResponse {
  success: boolean;
  requiresTwoFactor: true;
  twoFactorToken: string;
}

export interface LoginSuccessResponse {
  success: boolean;
  requiresTwoFactor?: false;
  user: User;
  accessToken: string;
  refreshToken: string;
}

export type LoginResponse = LoginTwoFactorResponse | LoginSuccessResponse;

export interface VerifyTwoFactorLoginPayload {
  twoFactorToken: string;
  code: string;
}

export interface VerifyTwoFactorLoginResponse {
  success: boolean;
  user: User;
  accessToken: string;
  refreshToken: string;
}
