import type { InputHTMLAttributes } from "react";

export interface Customer {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string | null;
  avatar?: string | null;
  createdAt: string;
  lastLogin?: string | null;
}

export interface CustomerAuthResponse {
  customer: Customer;
  accessToken: string;
  refreshToken: string;
}

export interface CustomerRefreshResponse {
  accessToken: string;
  refreshToken: string;
}

export interface CustomerInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}
