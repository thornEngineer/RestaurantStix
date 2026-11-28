import api from "../../../api/interceptor";

export const getOrderByIdService = async (id: string) => {
  const { data } = await api.get(`/orders/${id}`);

  return data.order;
};
