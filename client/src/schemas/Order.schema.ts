import { z } from "zod";

export const orderSchema = z.object({
  customerName: z
    .string()
    .min(2, "Customer name must contain at least 2 characters"),

  phone: z.string().min(10, "Phone number is required"),

  tableId: z.string().min(1, "Table is required"),

  waiterId: z.string().min(1, "Waiter is required"),

  reservationId: z.string().optional(),

  items: z
    .array(
      z.object({
        menuItemId: z.string().min(1, "Menu item is required"),

        quantity: z
          .number()
          .int("Quantity must be a whole number")
          .min(1, "Quantity must be greater than 0"),
      }),
    )
    .min(1, "Order must contain at least one item"),
});

export const updateOrderSchema = z.object({
  orderStatus: z.enum([
    "PENDING",
    "PREPARING",
    "READY",
    "COMPLETED",
    "CANCELLED",
  ]),
});

export type OrderFormData = z.infer<typeof orderSchema>;

export type UpdateOrderFormData = z.infer<typeof updateOrderSchema>;
