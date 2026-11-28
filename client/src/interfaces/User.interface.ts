import type { UserRole } from "../store/auth/enums/UserRole";

export interface User {
  id: string;

  firstName: string;
  lastName: string;

  email: string;
  phone?: string;
  role: UserRole;
  status: UserStatus;

  avatar?: string;

  createdAt: string;
  lastLogin: string;
}

export const UserStatus = {
  ACTIVE: "ACTIVE",
  INACTIVE: "INACTIVE",
  VACATION: "VACATION",
} as const;

export type UserStatus = (typeof UserStatus)[keyof typeof UserStatus];
