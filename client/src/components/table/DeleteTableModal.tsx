import { useEffect } from "react";
import { IoClose } from "react-icons/io5";
import "./DeleteTableModal.scss";
import type { DeleteTableModalProps } from "../../interfaces/Table.interface";

const DeleteTableModal = ({
  isOpen,
  onClose,
  onConfirm,
  tableNumber,
}: DeleteTableModalProps) => {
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
    <div className="delete_table_overlay" onClick={onClose}>
      <div
        className="delete_table_modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="delete_table_header">
          <h2>Delete Table</h2>

          <button
            type="button"
            className="delete_table_close"
            onClick={onClose}
          >
            <IoClose size={22} />
          </button>
        </div>

        <div className="delete_table_body">
          <p>Are you sure you want to delete</p>

          <div className="delete_table_name">Table #{tableNumber}</div>

          <span className="delete_table_warning">
            This action cannot be undone.
          </span>

          <div className="delete_table_buttons">
            <button
              type="button"
              className="delete_table_cancel"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="button"
              className="delete_table_delete"
              onClick={onConfirm}
            >
              Delete Table
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteTableModal;
