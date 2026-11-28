import { FaPlus } from "react-icons/fa";
import "./EmployeesHeader.scss";
import type { EmployeesHeaderProps } from "../../../interfaces/Employee.interface";

const EmployeesHeader = ({ onAddEmployee }: EmployeesHeaderProps) => {
  return (
    <header className="employees_header">
      <div className="employees_header_info">
        <h1 className="employees_header_title">Employees</h1>

        <p className="employees_header_description">Manage restaurant staff</p>
      </div>

      <button className="employees_header_button" onClick={onAddEmployee}>
        <FaPlus />
        <span>Add Employee</span>
      </button>
    </header>
  );
};

export default EmployeesHeader;
