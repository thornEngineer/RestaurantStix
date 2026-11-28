import { z } from "zod";

export const ResetPasswordSchema = z
  .object({
    password: z.string().min(8, "Password must contain at least 8 characters"),

    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });
