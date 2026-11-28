import { FaSearch } from "react-icons/fa";
import "./OrdersSearch.scss";
import type { OrdersSearchProps } from "../../../interfaces/Order.interface";

const OrdersSearch = ({ search, onSearchChange }: OrdersSearchProps) => {
  return (
    <section className="orders_search">
      <FaSearch className="orders_search_icon" />

      <input
        className="orders_search_input"
        type="text"
        placeholder="Search orders..."
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
      />
    </section>
  );
};

export default OrdersSearch;
