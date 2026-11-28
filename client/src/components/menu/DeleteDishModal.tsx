import { IoClose } from "react-icons/io5";
import "./DeleteDishModal.scss";
import type { DeleteDishModalProps } from "../../interfaces/Menu.interface";

const DeleteDishModal = ({
  isOpen,
  onClose,
  onDelete,
  dish,
}: DeleteDishModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="delete_dish_overlay" onClick={onClose}>
      <div
        className="delete_dish_modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="delete_dish_header">
          <h2>Delete Dish</h2>

          <button type="button" className="delete_dish_close" onClick={onClose}>
            <IoClose size={22} />
          </button>
        </div>

        <div className="delete_dish_content">
          <p>Are you sure you want to delete dish</p>

          <h3>{dish?.name}</h3>

          <span>This action cannot be undone.</span>
        </div>

        <div className="delete_dish_buttons">
          <button
            type="button"
            className="delete_dish_cancel"
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            type="button"
            className="delete_dish_delete"
            onClick={onDelete}
          >
            Delete Dish
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteDishModal;
