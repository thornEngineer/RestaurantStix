import type {
  OrderFilter,
  OrdersFiltersProps,
} from "../../../interfaces/Order.interface";
import { OrderStatus } from "../../../store/orders/enums/OrderStatus";
import "./OrdersFilters.scss";

const OrdersFilters = ({ filter, onFilterChange }: OrdersFiltersProps) => {
  const filters: OrderFilter[] = [
    "All",
    OrderStatus.PENDING,
    OrderStatus.PREPARING,
    OrderStatus.READY,
    OrderStatus.COMPLETED,
    OrderStatus.CANCELLED,
  ];

  return (
    <section className="orders_filters">
      {filters.map((item) => (
        <button
          key={item}
          type="button"
          className={`orders_filters_button ${filter === item ? "active" : ""}`}
          onClick={() => onFilterChange(item)}
        >
          {item.charAt(0).toUpperCase() + item.slice(1).toLowerCase()}
        </button>
      ))}
    </section>
  );
};

export default OrdersFilters;
