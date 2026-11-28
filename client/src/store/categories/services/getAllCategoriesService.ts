import api from "../../../api/interceptor";

export const getAllCategoriesService = async () => {
  const { data } = await api.get("/categories/all");

  return data.categories;
};
