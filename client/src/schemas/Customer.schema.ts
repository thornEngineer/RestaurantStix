import { z } from "zod";

export const CustomerRegisterSchema = z
  .object({
    firstName: z
      .string()
      .min(2, "First name must contain at least 2 characters"),

    lastName: z.string().min(2, "Last name must contain at least 2 characters"),

    email: z.email("Invalid email address"),

    password: z.string().min(8, "Password must contain at least 8 characters"),

    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

export const CustomerLoginSchema = z.object({
  email: z.email("Invalid email address"),

  password: z.string().min(8, "Password must contain at least 8 characters"),
});

export type CustomerRegisterFormData = z.infer<typeof CustomerRegisterSchema>;

export type CustomerLoginFormData = z.infer<typeof CustomerLoginSchema>;
