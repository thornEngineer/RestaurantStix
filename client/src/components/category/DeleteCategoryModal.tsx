import { IoClose } from "react-icons/io5";
import "./DeleteCategoryModal.scss";
import type { DeleteCategoryModalProps } from "../../interfaces/Category.interface";

const DeleteCategoryModal = ({
  isOpen,
  onClose,
  onDelete,
  category,
}: DeleteCategoryModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="delete_category_overlay" onClick={onClose}>
      <div
        className="delete_category_modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="delete_category_header">
          <h2>Delete Category</h2>

          <button
            type="button"
            className="delete_category_close"
            onClick={onClose}
          >
            <IoClose size={22} />
          </button>
        </div>

        <div className="delete_category_content">
          <p>Are you sure you want to delete category</p>

          <h3>{category?.name}</h3>

          <span>This action cannot be undone.</span>
        </div>

        <div className="delete_category_buttons">
          <button
            type="button"
            className="delete_category_cancel"
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            type="button"
            className="delete_category_delete"
            onClick={onDelete}
          >
            Delete Category
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteCategoryModal;
