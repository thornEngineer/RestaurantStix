import api from "../../../api/interceptor";
import type { CreateTablePayload } from "../payloads/CreateTablePayload";

export const createTableService = async (payload: CreateTablePayload) => {
  const { data } = await api.post("/restaurant-tables", payload);

  return data.restaurantTable;
};
