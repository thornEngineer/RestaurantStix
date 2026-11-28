import { UserRole, UserStatus } from "../generated/prisma";

export interface UpdateUserDto {
  firstName: string;

  lastName: string;

  email: string;

  phone: string;
  password: string;

  role: UserRole;
  status: UserStatus;
}

export interface ChangePasswordDto {
  currentPassword: string;
  newPassword: string;
}

export interface CreateEmployeeDto {
  firstName: string;
  lastName: string;

  email: string;
  phone: string;

  password: string;

  role: UserRole;
  status: UserStatus;
}
