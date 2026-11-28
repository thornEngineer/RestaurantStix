import type { OrderStatusProps } from "../../../interfaces/Order.interface";
import "./OrderStatus.scss";

const OrderStatus = ({ status }: OrderStatusProps) => {
  return (
    <span className={`order_status ${status}`}>
      {status.charAt(0).toUpperCase() + status.slice(1).toLowerCase()}
    </span>
  );
};

export default OrderStatus;
