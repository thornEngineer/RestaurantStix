import api from "../../../api/interceptor";
import type { Order } from "../../../interfaces/Order.interface";
import type { CreateOrderPayload } from "../payloads/CreateOrderPayload";

export const createOrderService = async (
  payload: CreateOrderPayload,
): Promise<Order> => {
  const { data } = await api.post("/orders", payload);

  return data.order;
};
