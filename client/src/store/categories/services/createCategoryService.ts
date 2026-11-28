import api from "../../../api/interceptor";
import type { CreateCategoryPayload } from "../payloads/CreateCategoryPayload";

export const createCategoryService = async (payload: CreateCategoryPayload) => {
  const { data } = await api.post("/categories", payload);

  return data.category;
};
