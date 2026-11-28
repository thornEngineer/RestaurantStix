import api from "../../../api/interceptor";

export const deleteOrderService = async (id: string): Promise<void> => {
  await api.delete(`/orders/${id}`);
};
