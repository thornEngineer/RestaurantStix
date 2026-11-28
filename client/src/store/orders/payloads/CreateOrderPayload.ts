export interface CreateOrderItemPayload {
  menuItemId: string;
  quantity: number;
}

export interface CreateOrderPayload {
  customerName: string;
  phone: string;
  tableId: string;
  waiterId: string;
  reservationId?: string;
  items: CreateOrderItemPayload[];
}
