import api from "../../../api/interceptor";

export const getTableByIdService = async (id: string) => {
  const { data } = await api.get(`/restaurant-tables/${id}`);

  return data.restaurantTable;
};
