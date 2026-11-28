import type { EmployeesTableProps } from "../../../interfaces/Employee.interface";
import { useAppSelector } from "../../../store/store";
import EmployeeRow from "./EmployeeRow";
import "./EmployeesTable.scss";

const EmployeesTable = ({ onEdit, onDelete, onView }: EmployeesTableProps) => {
  const { employees } = useAppSelector((store) => store.employees);
  return (
    <div className="employees_table_wrapper">
      <section className="employees_table">
        <div className="employees_table_header">
          <span>Name</span>
          <span>Role</span>
          <span>Phone</span>
          <span>Status</span>
          <span>Actions</span>
        </div>

        <div className="employees_table_body">
          {employees.map((employee) => {
            return (
              <EmployeeRow
                key={employee.id}
                employee={employee}
                onEdit={onEdit}
                onDelete={onDelete}
                onView={onView}
              />
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default EmployeesTable;
