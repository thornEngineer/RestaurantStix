import { useEffect } from "react";
import { IoClose } from "react-icons/io5";
import "./EmployeeDetailsModal.scss";
import type { EmployeeDetailsModalProps } from "../../interfaces/Employee.interface";

const EmployeeDetailsModal = ({
  isOpen,
  onClose,
  employee,
}: EmployeeDetailsModalProps) => {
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

  if (!isOpen || !employee) return null;

  return (
    <div className="employee_details_overlay" onClick={onClose}>
      <div
        className="employee_details_modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="employee_details_header">
          <h2>Employee Details</h2>

          <button
            type="button"
            className="employee_details_close"
            onClick={onClose}
          >
            <IoClose size={22} />
          </button>
        </div>

        <div className="employee_details_body">
          <div className="employee_details_avatar">
            {employee.avatar ? (
              <img
                src={employee.avatar}
                alt={`${employee.firstName} ${employee.lastName}`}
              />
            ) : (
              employee.firstName.charAt(0).toUpperCase()
            )}
          </div>

          <h3>
            {employee.firstName} {employee.lastName}
          </h3>

          <div className="employee_details_info">
            <div>
              <span>Email</span>
              <p>{employee.email}</p>
            </div>

            <div>
              <span>Phone</span>
              <p>{employee.phone}</p>
            </div>

            <div>
              <span>Role</span>
              <p>{employee.role}</p>
            </div>

            <div>
              <span>Status</span>
              <p>{employee.status}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDetailsModal;
