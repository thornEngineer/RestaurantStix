import { useEffect } from "react";
import { IoClose } from "react-icons/io5";
import "./DeleteEmployeeModal.scss";
import type { DeleteEmployeeModalProps } from "../../interfaces/Employee.interface";

const DeleteEmployeeModal = ({
  isOpen,
  onClose,
  onConfirm,
  employeeName,
}: DeleteEmployeeModalProps) => {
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
    <div className="delete_employee_overlay" onClick={onClose}>
      <div
        className="delete_employee_modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="delete_employee_header">
          <h2>Delete Employee</h2>

          <button
            type="button"
            className="delete_employee_close"
            onClick={onClose}
          >
            <IoClose size={22} />
          </button>
        </div>

        <div className="delete_employee_body">
          <p>Are you sure you want to delete</p>

          <div className="delete_employee_name">{employeeName}</div>

          <span className="delete_employee_warning">
            This action cannot be undone.
          </span>

          <div className="delete_employee_buttons">
            <button
              type="button"
              className="delete_employee_cancel"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="button"
              className="delete_employee_delete"
              onClick={onConfirm}
            >
              Delete Employee
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteEmployeeModal;
