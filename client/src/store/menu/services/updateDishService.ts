import api from "../../../api/interceptor";
import type { UpdateDishPayload } from "../payloads/UpdateDishPayload";

export const updateDishService = async (payload: UpdateDishPayload) => {
  const { id, ...body } = payload;

  const { data } = await api.put(`/menu-items/${id}`, body);

  return data.menuItem;
};
