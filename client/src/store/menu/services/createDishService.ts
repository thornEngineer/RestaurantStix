import type { CreateDishPayload } from "../payloads/CreateDishPayload";
import api from "../../../api/interceptor";

export const createDishService = async (payload: CreateDishPayload) => {
  const { data } = await api.post("/menu-items", payload);

  return data.menuItem;
};
