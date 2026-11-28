import type { DishStatus } from "../enums/DishStatus";

export interface UpdateDishPayload {
  id: string;
  name?: string;
  description?: string;
  price?: number;
  categoryId?: string;
  status?: DishStatus;
}
