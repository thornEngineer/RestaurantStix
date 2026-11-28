import { z } from "zod";

export const menuSchema = z.object({
  name: z.string().min(2, "Dish name must contain at least 2 characters"),

  description: z
    .string()
    .max(500, "Description must contain at most 500 characters")
    .optional(),

  categoryId: z.string().min(1, "Category is required"),

  price: z.number().min(0.01, "Price must be greater than 0"),

  status: z.enum(["AVAILABLE", "UNAVAILABLE"]),
});

export type MenuFormData = z.infer<typeof menuSchema>;
