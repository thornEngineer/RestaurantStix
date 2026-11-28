import "./EmployeeRow.scss";
import type { EmployeeRowProps } from "../../../interfaces/Employee.interface";
import EmployeeActions from "../../../components/employee/EmployeeActions";

const EmployeeRow = ({
  employee,
  onEdit,
  onDelete,
  onView,
}: EmployeeRowProps) => {
  return (
    <div className="employee_row">
      <div className="employee_row_name" onClick={() => onView(employee.id)}>
        <div className="employee_row_avatar">
          {employee.avatar ? (
            <img
              src={employee.avatar}
              alt={`${employee.firstName} ${employee.lastName}`}
              className="employee_row_avatar_image"
            />
          ) : (
            employee.firstName.charAt(0).toUpperCase()
          )}
        </div>

        <div className="employee_row_info">
          <h3>{employee.firstName}</h3>
          <span>{employee.email}</span>
        </div>
      </div>

      <span>
        {employee.role.charAt(0).toUpperCase() +
          employee.role.slice(1).toLowerCase()}
      </span>

      <span>{employee.phone}</span>

      <span
        className={`employee_row_status ${employee.status.charAt(0).toUpperCase() + employee.status.slice(1).toLowerCase()}`}
      >
        {employee.status.charAt(0).toUpperCase() +
          employee.status.slice(1).toLowerCase()}
      </span>

      <EmployeeActions
        onEdit={() => onEdit(employee)}
        onDelete={() => onDelete(employee)}
      />
    </div>
  );
};

export default EmployeeRow;
