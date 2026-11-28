import { z } from "zod";
import { ReservationStatus } from "../store/reservations/enum/ReservationStatus";

export const reservationSchema = z
  .object({
    customerName: z
      .string()
      .min(2, "Customer name must contain at least 2 characters"),

    phone: z.string().min(10, "Phone number is required"),

    guests: z.number().min(1, "Minimum 1 guest").max(20, "Maximum 20 guests"),

    tableId: z.string().min(1, "Table is required"),

    date: z
      .string()
      .min(1, "Date is required")
      .refine(
        (value) => {
          const selected = new Date(value);
          const today = new Date();

          today.setHours(0, 0, 0, 0);
          selected.setHours(0, 0, 0, 0);

          return selected >= today;
        },
        {
          message: "Reservation date cannot be in the past",
        },
      ),

    time: z.string().min(1, "Time is required"),

    status: z.enum(ReservationStatus),
  })
  .superRefine((data, ctx) => {
    const now = new Date();

    const reservationDate = new Date(`${data.date}T${data.time}`);

    if (reservationDate < now) {
      ctx.addIssue({
        code: "custom",
        path: ["time"],
        message: "Reservation time cannot be in the past",
      });
    }
  });

export type ReservationFormData = z.infer<typeof reservationSchema>;
