import api from "../../../api/interceptor";

export const getDishByIdService = async (id: string) => {
  const { data } = await api.get(`/menu-items/${id}`);

  return data.menuItem;
};
