import api from "../../../api/interceptor";
import type { UpdateTablePayload } from "../payloads/UpdateTablePayload";

export const updateTableService = async (payload: UpdateTablePayload) => {
  const { id, ...body } = payload;

  const { data } = await api.put(`/restaurant-tables/${id}`, body);

  return data.restaurantTable;
};
