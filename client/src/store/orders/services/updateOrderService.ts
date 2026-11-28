import api from "../../../api/interceptor";
import type { Order } from "../../../interfaces/Order.interface";
import type { UpdateOrderPayload } from "../payloads/UpdateOrderPayload";

export const updateOrderService = async (
  payload: UpdateOrderPayload,
): Promise<Order> => {
  const { id, orderStatus } = payload;

  const { data } = await api.put(`/orders/${id}`, {
    orderStatus,
  });

  return data.order;
};
