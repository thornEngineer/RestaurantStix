import api from "../../../api/interceptor";

export const deleteCategoryService = async (id: string) => {
  await api.delete(`/categories/${id}`);

  return id;
};
