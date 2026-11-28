import { z } from "zod";

export const editProfileSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
});

export const editPersonalInfoSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "First name must be at least 2 characters"),
  email: z.email("Invalid email"),
  phone: z.string().min(10, "Phone number is too short"),
  role: z.string().min(2),
});

export const editAccountSchema = z.object({
  username: z.string().min(3),
  accountId: z.string().min(1),
  status: z.string().min(1),
  emailVerified: z.string().min(1),
  createdAt: z.string().min(1),
  lastLogin: z.string().min(1),
});

export type ProfileFormData = {
  firstName?: string;
  lastName?: string;

  email?: string;
  phone?: string;
  role?: string;

  username?: string;
  accountId?: string;
  status?: string;
  emailVerified?: string;
  createdAt?: string;
  lastLogin?: string;
};
