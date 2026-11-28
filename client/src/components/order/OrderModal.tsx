import { useEffect } from "react";
import { IoClose } from "react-icons/io5";
import OrderForm from "./OrderForm";
import "./OrderModal.scss";
import type { OrderModalProps } from "../../interfaces/Order.interface";

const OrderModal = ({ isOpen, onClose, mode, order }: OrderModalProps) => {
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

  if (!isOpen) return null;

  return (
    <div className="order_modal_overlay" onClick={onClose}>
      <div className="order_modal" onClick={(event) => event.stopPropagation()}>
        <div className="order_modal_header">
          <h2>{mode === "create" ? "New Order" : "Edit Order"}</h2>

          <button type="button" className="order_modal_close" onClick={onClose}>
            <IoClose size={22} />
          </button>
        </div>

        <div className="order_modal_body">
          <OrderForm mode={mode} order={order} onCancel={onClose} />
        </div>
      </div>
    </div>
  );
};

export default OrderModal;
