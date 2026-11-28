import { useNavigate } from "react-router-dom";
import "./RecentOrders.scss";
import { useAppSelector } from "../../../store/store";

const RecentOrders = () => {
  const navigate = useNavigate();

  const orders = useAppSelector((state) => state.orders.orders);

  const recentOrders = orders.slice(0, 5);

  return (
    <section className="recent_orders">
      <div className="recent_orders_header">
        <h2 className="recent_orders_title">Recent Orders</h2>

        <button
          type="button"
          className="recent_orders_button"
          onClick={() => navigate("/dashboard/orders")}
        >
          View All
        </button>
      </div>

      <div className="recent_orders_table">
        <div className="recent_orders_table_head">
          <span>Order #</span>
          <span>Customer</span>
          <span>Table</span>
          <span>Waiter</span>
          <span>Total</span>
          <span>Status</span>
        </div>

        <div className="recent_orders_table_body">
          {recentOrders.length > 0 ? (
            recentOrders.map((order) => (
              <div className="recent_orders_row" key={order.id}>
                <span>#{order.orderNumber}</span>

                <span>{order.customerName}</span>

                <span>{order.table ? `#${order.table.number}` : "—"}</span>

                <span>
                  {order.waiter
                    ? `${order.waiter.firstName} ${order.waiter.lastName}`
                    : "—"}
                </span>

                <span>${Number(order.totalPrice).toFixed(2)}</span>

                <span
                  className={`recent_orders_status ${order.orderStatus.toLowerCase()}`}
                >
                  {order.orderStatus}
                </span>
              </div>
            ))
          ) : (
            <div className="recent_orders_empty">No recent orders</div>
          )}
        </div>
      </div>
    </section>
  );
};

export default RecentOrders;
