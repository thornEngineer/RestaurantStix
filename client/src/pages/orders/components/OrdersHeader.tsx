import { FaPlus } from "react-icons/fa";
import "./OrdersHeader.scss";
import type { OrdersHeaderProps } from "../../../interfaces/Order.interface";

const OrdersHeader = ({ onCreate }: OrdersHeaderProps) => {
  return (
    <header className="orders_header">
      <div className="orders_header_info">
        <h1 className="orders_header_title">Orders</h1>

        <p className="orders_header_description">Manage restaurant orders</p>
      </div>

      <button className="orders_header_button" onClick={onCreate}>
        <FaPlus />
        New Order
      </button>
    </header>
  );
};

export default OrdersHeader;
