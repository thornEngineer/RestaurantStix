import type { InputHTMLAttributes } from "react";

export interface ForgotPasswordFormData {
  email: string;
}

export interface ForgotPasswordInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}
