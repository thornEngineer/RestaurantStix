import type { InputHTMLAttributes } from "react";

export interface RegisterFormData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface RegisterInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  type: "text" | "email" | "password";
  error?: string;
}
