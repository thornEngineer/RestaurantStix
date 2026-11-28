import { useEffect } from "react";
import { IoClose } from "react-icons/io5";
import type { OrderDetailsModalProps } from "../../interfaces/Order.interface";
import "./OrderDetailsModal.scss";

const OrderDetailsModal = ({
  isOpen,
  onClose,
  order,
}: OrderDetailsModalProps) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen || !order) return null;

  return (
    <div className="order_details_overlay" onClick={onClose}>
      <div
        className="order_details_modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="order_details_header">
          <h2>Order #{order.orderNumber}</h2>

          <button
            type="button"
            className="order_details_close"
            onClick={onClose}
          >
            <IoClose size={22} />
          </button>
        </div>

        <div className="order_details_body">
          <div className="order_details_section">
            <h3>Customer</h3>

            <div className="order_details_info">
              <div>
                <span>Name</span>
                <p>{order.customerName}</p>
              </div>

              <div>
                <span>Phone</span>
                <p>{order.phone}</p>
              </div>
            </div>
          </div>

          <div className="order_details_section">
            <h3>Order Information</h3>

            <div className="order_details_info">
              <div>
                <span>Table</span>
                <p>Table #{order.table.number}</p>
              </div>

              <div>
                <span>Waiter</span>
                <p>
                  {order.waiter.firstName} {order.waiter.lastName}
                </p>
              </div>

              <div>
                <span>Status</span>
                <p>{order.orderStatus}</p>
              </div>

              <div>
                <span>Total</span>
                <p>${Number(order.totalPrice).toFixed(2)}</p>
              </div>
            </div>
          </div>

          <div className="order_details_section">
            <h3>Order Items</h3>

            <div className="order_details_items">
              {order.orderItems.map((item) => (
                <div className="order_details_item" key={item.id}>
                  <div>
                    <strong>{item.menuItem.name}</strong>
                    <span>
                      {item.quantity} × ${Number(item.price).toFixed(2)}
                    </span>
                  </div>

                  <p>${(Number(item.price) * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailsModal;
