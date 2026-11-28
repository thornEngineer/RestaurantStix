import api from "../../../api/interceptor";

export const deleteTableService = async (id: string) => {
  await api.delete(`/restaurant-tables/${id}`);

  return id;
};
