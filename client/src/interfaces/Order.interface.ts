import type { InputHTMLAttributes } from "react";
import type { OrderStatus } from "../store/orders/enums/OrderStatus";
import type { SelectOption } from "./SelectOption.interface";

export interface OrderTable {
  id: string;
  number: number;
}

export interface OrderWaiter {
  id: string;
  firstName: string;
  lastName: string;
  role: string;
}

export interface OrderMenuItem {
  id: string;
  name: string;
  price: number;
}

export interface OrderItem {
  id: string;
  quantity: number;
  price: number;
  menuItem: OrderMenuItem;
}

export interface Order {
  id: string;
  createdAt: string;
  updatedAt: string;

  orderNumber: number;
  customerName: string;
  phone: string;

  orderStatus: OrderStatus;
  totalPrice: number;

  table: OrderTable;
  waiter: OrderWaiter;
  orderItems: OrderItem[];
}

export interface OrderRowProps {
  order: Order;
  onEdit: (order: Order) => void;
  onDelete: (order: Order) => void;
  onView: (id: string) => void;
}

export interface DeleteOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: Order | null;
  onDelete: (order: Order) => void;
}

export interface OrderActionsProps {
  order: Order;
  onEdit: (order: Order) => void;
  onDelete: (order: Order) => void;
}

export interface OrderFormProps {
  mode: "create" | "edit";
  onCancel: () => void;
  order?: Order | null;
}

export interface OrderInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: "create" | "edit";
  order?: Order | null;
}

export interface OrderSelectProps {
  label: string;
  options: string[] | SelectOption[];
  error?: string;
}

export interface OrderPaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export type OrderFilter = "All" | OrderStatus;

export interface OrdersFiltersProps {
  filter: OrderFilter;
  onFilterChange: (filter: OrderFilter) => void;
}

export interface OrdersHeaderProps {
  onCreate: () => void;
}

export interface OrdersSearchProps {
  search: string;
  onSearchChange: (value: string) => void;
}

export interface OrdersTableProps {
  orders: Order[];
  onEdit: (order: Order) => void;
  onDelete: (order: Order) => void;
  onView: (id: string) => void;
}

export interface OrderDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: Order | null;
}

export interface OrderStatusProps {
  status: "PENDING" | "PREPARING" | "READY" | "COMPLETED" | "CANCELLED";
}

export interface GetOrdersResponse {
  orders: Order[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface GetOrdersParams {
  page: number;
  limit: number;
  search?: string;
  status?: OrderStatus;
}
