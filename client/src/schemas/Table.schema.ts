import { z } from "zod";

export const tableSchema = z.object({
  number: z.number().min(1, "Table number must be greater than 0"),

  capacity: z
    .number()
    .min(1, "Table must have at least 1 seat")
    .max(20, "Maximum 20 seats"),

  location: z.enum(["MAIN_HALL", "TERRACE_HALL", "VIP_HALL", "PRIVATE_HALL"]),

  restaurantStatusTable: z.enum(["AVAILABLE", "OCCUPIED", "RESERVED"]),
});

export type TableFormData = z.infer<typeof tableSchema>;
