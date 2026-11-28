import api from "../../../api/interceptor";
import type { UpdateCategoryPayload } from "../payloads/UpdateCategoryPayload";

export const updateCategoryService = async (payload: UpdateCategoryPayload) => {
  const { id, ...body } = payload;

  const { data } = await api.put(`/categories/${id}`, body);

  return data.category;
};
