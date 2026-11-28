import type { EmployeeStatusProps } from "../../../interfaces/Employee.interface";
import "./EmployeeStatus.scss";

const EmployeeStatus = ({ status }: EmployeeStatusProps) => {
  return <span className={`employee_status ${status}`}>{status}</span>;
};

export default EmployeeStatus;
