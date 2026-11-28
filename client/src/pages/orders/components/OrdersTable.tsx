import { FaSearch } from "react-icons/fa";
import OrderRow from "./OrderRow";
import "./OrdersTable.scss";
import type { OrdersTableProps } from "../../../interfaces/Order.interface";

const OrdersTable = ({
  orders,
  onEdit,
  onDelete,
  onView,
}: OrdersTableProps) => {
  return (
    <div className="orders_table_wrapper">
      <section className="orders_table">
        <div className="orders_table_header">
          <span>Order #</span>
          <span>Customer</span>
          <span>Table</span>
          <span>Total</span>
          <span>Status</span>
          <span>Actions</span>
        </div>

        <div className="orders_table_body">
          {orders.length > 0 ? (
            orders.map((order) => (
              <OrderRow
                key={order.id}
                order={order}
                onEdit={onEdit}
                onDelete={onDelete}
                onView={onView}
              />
            ))
          ) : (
            <div className="orders_table_empty">
              <FaSearch className="orders_table_empty_icon" />

              <h3>No orders found</h3>

              <p>Try changing your search or filters</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default OrdersTable;
