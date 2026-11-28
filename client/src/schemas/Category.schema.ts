import { z } from "zod";

export const categorySchema = z.object({
  name: z.string().min(2, "Category name must contain at least 2 characters"),

  description: z
    .string()
    .max(255, "Description is too long")
    .optional()
    .or(z.literal("")),
});

export type CategoryFormData = z.infer<typeof categorySchema>;
