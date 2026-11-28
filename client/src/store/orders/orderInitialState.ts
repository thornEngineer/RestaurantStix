import type { Order } from "../../interfaces/Order.interface";

export interface OrderState {
  orders: Order[];
  selectedOrder: Order | null;
  page: number;
  limit: number;
  total: number;
  totalPages: number;

  isLoading: boolean;

  error: string | null;
}

export const orderInitialState: OrderState = {
  orders: [],
  selectedOrder: null,
  page: 1,
  limit: 10,
  total: 0,
  totalPages: 0,

  isLoading: false,

  error: null,
};
