import api from "../../../api/interceptor";

export const deleteDishService = async (id: string) => {
  await api.delete(`/menu-items/${id}`);

  return id;
};
