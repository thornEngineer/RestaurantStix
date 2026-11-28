import type { DishStatus } from "../enums/DishStatus";

export interface CreateDishPayload {
  name: string;
  description?: string;
  price: number;
  categoryId: string;
  status: DishStatus;
}
