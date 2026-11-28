import type { OrderStatus } from "../enums/OrderStatus";

export interface UpdateOrderPayload {
  id: string;
  orderStatus: OrderStatus;
}
