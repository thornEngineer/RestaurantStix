import { z } from "zod";

const employeeBaseSchema = z.object({
  firstName: z.string().min(2, "First name must contain at least 2 characters"),

  lastName: z.string().min(2, "Last name must contain at least 2 characters"),

  email: z.email("Invalid email address"),

  phone: z.string().min(10, "Invalid phone number"),

  role: z.enum(["ADMIN", "MANAGER", "WAITER", "CHEF"]),

  status: z.enum(["ACTIVE", "INACTIVE", "VACATION"]),
});

export const employeeSchema = employeeBaseSchema
  .extend({
    password: z.string().min(8, "Password must contain at least 8 characters"),

    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

export const updateEmployeeSchema = employeeBaseSchema;

export type EmployeeFormData = z.infer<typeof employeeSchema>;

export type UpdateEmployeeFormData = z.infer<typeof updateEmployeeSchema>;
