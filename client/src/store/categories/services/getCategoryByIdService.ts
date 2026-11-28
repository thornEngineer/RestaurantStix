import api from "../../../api/interceptor";

export const getCategoryByIdService = async (id: string) => {
  const { data } = await api.get(`/categories/${id}`);

  return data.category;
};
