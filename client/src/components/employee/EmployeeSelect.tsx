import type { EmployeeSelectProps } from "../../interfaces/Employee.interface";
import "./EmployeeSelect.scss";

const EmployeeSelect = ({
  label,
  error,
  options,
  ...props
}: EmployeeSelectProps) => {
  return (
    <div className="employee_select">
      <label className="employee_select_label">{label}</label>

      <select
        className={`employee_select_field ${error ? "error" : ""}`}
        {...props}
      >
        <option value="" disabled>
          Select {label}
        </option>

        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>

      {error && <span className="employee_select_error">{error}</span>}
    </div>
  );
};

export default EmployeeSelect;
