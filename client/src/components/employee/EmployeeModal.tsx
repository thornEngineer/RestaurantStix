import { useEffect } from "react";
import "./EmployeeModal.scss";
import EmployeeForm from "./EmployeeForm";
import type { EmployeeModalProps } from "../../interfaces/Employee.interface";

const EmployeeModal = ({
  isOpen,
  onClose,
  mode,
  employee,
  onSuccess,
}: EmployeeModalProps) => {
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
    <div className="employee_modal_overlay" onClick={onClose}>
      <div
        className="employee_modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="employee_modal_header">
          <h2>{mode === "create" ? "Add Employee" : "Edit Employee"}</h2>

          <button
            type="button"
            className="employee_modal_close"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        <div className="employee_modal_body">
          <EmployeeForm
            onCancel={onClose}
            mode={mode}
            employee={employee}
            onSuccess={onSuccess}
          />
        </div>
      </div>
    </div>
  );
};

export default EmployeeModal;
