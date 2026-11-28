import { useEffect, useRef, useState } from "react";
import "./EmployeeActions.scss";
import { FaEdit, FaTrash } from "react-icons/fa";
import { HiOutlineDotsVertical } from "react-icons/hi";
import type { EmployeeActionsProps } from "../../interfaces/Employee.interface";

const EmployeeActions = ({ onEdit, onDelete }: EmployeeActionsProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);
  return (
    <div className="employee_actions" ref={menuRef}>
      <button
        className={`employee_actions_button ${isOpen ? "active" : ""}`}
        type="button"
        onClick={toggleMenu}
      >
        <HiOutlineDotsVertical />
      </button>

      {isOpen && (
        <div className="employee_actions_menu">
          <button className="employee_actions_item edit" onClick={onEdit}>
            <FaEdit />
            <span>Edit Employee</span>
          </button>

          <button className="employee_actions_item danger" onClick={onDelete}>
            <FaTrash />
            <span>Delete Employee</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default EmployeeActions;
