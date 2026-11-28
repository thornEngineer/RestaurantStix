import "./OrderRow.scss";
import type { OrderRowProps } from "../../../interfaces/Order.interface";
import OrderStatus from "./OrderStatus";
import OrderActions from "../../../components/order/OrderActions";

const OrderRow = ({ order, onEdit, onDelete, onView }: OrderRowProps) => {
  return (
    <div className="order_row">
      <span className="order_row_number" onClick={() => onView(order.id)}>
        #{order.orderNumber}
      </span>

      <div className="order_row_customer">
        <h3>{order.customerName}</h3>
        <span>{order.phone}</span>
      </div>

      <span className="order_row_table">Table #{order.table.number}</span>

      <span className="order_row_total">
        ${Number(order.totalPrice).toFixed(2)}
      </span>

      <OrderStatus status={order.orderStatus} />

      <OrderActions order={order} onEdit={onEdit} onDelete={onDelete} />
    </div>
  );
};

export default OrderRow;
