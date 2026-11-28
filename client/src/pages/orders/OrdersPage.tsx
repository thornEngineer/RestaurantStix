import { useEffect, useState } from "react";
import OrdersFilters from "./components/OrdersFilters";
import OrdersHeader from "./components/OrdersHeader";
import OrdersSearch from "./components/OrdersSearch";
import OrdersTable from "./components/OrdersTable";
import "./OrdersPage.scss";

import type { Order, OrderFilter } from "../../interfaces/Order.interface";

import OrderModal from "../../components/order/OrderModal";
import DeleteOrderModal from "../../components/order/DeleteOrderModal";

import { useAppDispatch, useAppSelector } from "../../store/store";

import {
  deleteOrder,
  getOrderById,
  getOrders,
} from "../../store/orders/orderThunk";
import OrderPagination from "./components/OrderPagination";
import OrderDetailsModal from "../../components/order/OrderDetailsModal";

const OrdersPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [mode, setMode] = useState<"create" | "edit">("create");

  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  const [search, setSearch] = useState("");

  const [filter, setFilter] = useState<OrderFilter>("All");

  const [page, setPage] = useState(1);

  const limit = 10;

  const dispatch = useAppDispatch();

  const {
    orders,
    totalPages,
    selectedOrder: selectedOrderFromStore,
  } = useAppSelector((state) => state.orders);

  useEffect(() => {
    dispatch(
      getOrders({
        page,
        limit,
        search: search.trim() || undefined,
        status: filter === "All" ? undefined : filter,
      }),
    );
  }, [dispatch, page, search, filter]);

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const handleFilterChange = (value: OrderFilter) => {
    setFilter(value);
    setPage(1);
  };

  const handleCreate = () => {
    setMode("create");

    setSelectedOrder(null);

    setIsModalOpen(true);
  };

  const handleEdit = (order: Order) => {
    setMode("edit");

    setSelectedOrder(order);

    setIsModalOpen(true);
  };

  const handleDelete = (order: Order) => {
    setSelectedOrder(order);

    setIsDeleteOpen(true);
  };

  const handleConfirmDelete = async (order: Order) => {
    const result = await dispatch(deleteOrder(order.id));

    if (deleteOrder.fulfilled.match(result)) {
      setIsDeleteOpen(false);
      setSelectedOrder(null);

      if (orders.length === 1 && page > 1) {
        setPage((prev) => prev - 1);
      }
    }
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleViewOrder = async (id: string) => {
    const result = await dispatch(getOrderById(id));

    if (getOrderById.fulfilled.match(result)) {
      setIsDetailsOpen(true);
    }
  };
  return (
    <section className="orders_page">
      <OrdersHeader onCreate={handleCreate} />

      <OrdersSearch search={search} onSearchChange={handleSearchChange} />

      <OrdersFilters filter={filter} onFilterChange={handleFilterChange} />

      <OrdersTable
        orders={orders}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onView={handleViewOrder}
      />

      <OrderDetailsModal
        isOpen={isDetailsOpen}
        onClose={() => setIsDetailsOpen(false)}
        order={selectedOrderFromStore}
      />

      <OrderPagination
        page={page}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />

      <OrderModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        mode={mode}
        order={selectedOrder}
      />

      <DeleteOrderModal
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        order={selectedOrder}
        onDelete={handleConfirmDelete}
      />
    </section>
  );
};

export default OrdersPage;
