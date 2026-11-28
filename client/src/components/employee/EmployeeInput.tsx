import type { EmployeeInputProps } from "../../interfaces/Employee.interface";
import "./EmployeeInput.scss";

const EmployeeInput = ({ label, error, ...props }: EmployeeInputProps) => {
  return (
    <div className="employee_input">
      <label className="employee_input_label">{label}</label>

      <input
        className={`employee_input_field ${error ? "error" : ""}`}
        {...props}
      />

      {error && <span className="employee_input_error">{error}</span>}
    </div>
  );
};

export default EmployeeInput;
