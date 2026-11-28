import { useEffect, useState } from "react";
import EmployeesHeader from "./components/EmployeesHeader";
import EmployeesTable from "./components/EmployeesTable";
import "./EmployeesPage.scss";
import type { Employee } from "../../interfaces/Employee.interface";
import EmployeeModal from "../../components/employee/EmployeeModal";
import DeleteEmployeeModal from "../../components/employee/DeleteEmployeeModal";
import { useAppDispatch, useAppSelector } from "../../store/store";
import {
  deleteEmployee,
  getEmployeeById,
  getEmployees,
} from "../../store/employees/employeeThunk";
import EmployeeDetailsModal from "../../components/employee/EmployeeDetailsModal";
import EmployeePagination from "./components/EmployeePagination";

const EmployeesPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  const [mode, setMode] = useState<"create" | "edit">("create");

  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(
    null,
  );

  const [page, setPage] = useState(1);

  const limit = 10;

  const dispatch = useAppDispatch();

  const totalPages = useAppSelector((state) => state.employees.totalPages);

  const selectedEmployeeFromStore = useAppSelector(
    (state) => state.employees.selectedEmployee,
  );

  useEffect(() => {
    dispatch(
      getEmployees({
        page,
        limit,
      }),
    );
  }, [dispatch, page]);

  const handleCreateEmployee = () => {
    setMode("create");

    setSelectedEmployee(null);

    setIsModalOpen(true);
  };

  const handleEditEmployee = (employee: Employee) => {
    setMode("edit");

    setSelectedEmployee(employee);

    setIsModalOpen(true);
  };

  const handleDeleteEmployee = (employee: Employee) => {
    setSelectedEmployee(employee);

    setIsDeleteOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!selectedEmployee) return;

    const result = await dispatch(deleteEmployee(selectedEmployee.id));

    if (deleteEmployee.fulfilled.match(result)) {
      setIsDeleteOpen(false);
      setSelectedEmployee(null);

      dispatch(
        getEmployees({
          page,
          limit,
        }),
      );
    }
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleSuccess = () => {
    dispatch(
      getEmployees({
        page,
        limit,
      }),
    );
  };

  const handleViewEmployee = async (id: string) => {
    const result = await dispatch(getEmployeeById(id));

    if (getEmployeeById.fulfilled.match(result)) {
      setIsDetailsOpen(true);
    }
  };

  return (
    <section className="employees_page">
      <EmployeesHeader onAddEmployee={handleCreateEmployee} />

      <EmployeesTable
        onEdit={handleEditEmployee}
        onDelete={handleDeleteEmployee}
        onView={handleViewEmployee}
      />

      <EmployeePagination
        page={page}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />

      <EmployeeModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        mode={mode}
        employee={selectedEmployee}
        onSuccess={handleSuccess}
      />

      <EmployeeDetailsModal
        isOpen={isDetailsOpen}
        onClose={() => setIsDetailsOpen(false)}
        employee={selectedEmployeeFromStore}
      />

      <DeleteEmployeeModal
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleConfirmDelete}
        employeeName={
          selectedEmployee
            ? `${selectedEmployee.firstName} ${selectedEmployee.lastName}`
            : undefined
        }
      />
    </section>
  );
};

export default EmployeesPage;
