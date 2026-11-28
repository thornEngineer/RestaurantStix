import { useEffect, useRef, useState } from "react";
import { FiEdit2, FiMoreVertical, FiTrash2 } from "react-icons/fi";
import "./OrderActions.scss";
import type { OrderActionsProps } from "../../interfaces/Order.interface";

const OrderActions = ({ order, onEdit, onDelete }: OrderActionsProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="order_actions" ref={menuRef}>
      <button
        type="button"
        className={`order_actions_button ${isOpen ? "active" : ""}`}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <FiMoreVertical />
      </button>

      {isOpen && (
        <div className="order_actions_menu">
          <button
            type="button"
            className="order_actions_item edit"
            onClick={() => {
              onEdit(order);
              setIsOpen(false);
            }}
          >
            <FiEdit2 />
            Edit Order
          </button>

          <button
            type="button"
            className="order_actions_item danger"
            onClick={() => {
              onDelete(order);
              setIsOpen(false);
            }}
          >
            <FiTrash2 />
            Delete Order
          </button>
        </div>
      )}
    </div>
  );
};

export default OrderActions;
