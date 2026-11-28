import { OrderStatus } from "../generated/prisma";

export interface CreateOrderItemDto {
  menuItemId: string;
  quantity: number;
}

export interface CreateOrderDto {
  tableId: string;
  waiterId: string;
  customerName: string;
  phone: string;
  reservationId?: string;
  items: CreateOrderItemDto[];
}

export interface UpdateOrderDto {
  orderStatus: OrderStatus;
}

export interface OrderCompletedEmailData {
  orderNumber: number;
}
