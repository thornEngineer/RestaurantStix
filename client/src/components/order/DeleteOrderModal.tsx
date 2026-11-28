import { IoClose } from "react-icons/io5";
import "./DeleteOrderModal.scss";
import type { DeleteOrderModalProps } from "../../interfaces/Order.interface";

const DeleteOrderModal = ({
  isOpen,
  onClose,
  order,
  onDelete,
}: DeleteOrderModalProps) => {
  if (!isOpen || !order) return null;
  return (
    <div className="delete_order_overlay" onClick={onClose}>
      <div
        className="delete_order_modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="delete_order_header">
          <h2>Delete Order</h2>

          <button
            type="button"
            className="delete_order_close"
            onClick={onClose}
          >
            <IoClose size={22} />
          </button>
        </div>

        <div className="delete_order_content">
          <p>Are you sure you want to delete order</p>

          <h3>#{order.orderNumber}</h3>

          <span>This action cannot be undone.</span>
        </div>

        <div className="delete_order_buttons">
          <button
            type="button"
            className="delete_order_cancel"
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            type="button"
            className="delete_order_delete"
            onClick={() => onDelete(order)}
          >
            Delete Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteOrderModal;
