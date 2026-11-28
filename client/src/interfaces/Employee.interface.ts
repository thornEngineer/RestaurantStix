import type { InputHTMLAttributes } from "react";
import type { EmployeeRole } from "../store/employees/enums/EmployeeRole";
import type { EmployeeStatus } from "../store/employees/enums/EmployeeStatus";

export interface Employee {
  id: string;

  firstName: string;
  lastName: string;

  email: string;
  phone: string;

  role: EmployeeRole;
  status: EmployeeStatus;
  avatar?: string;
}

export type UpdateEmployeePayload = Omit<Employee, "id">;

export interface EmployeeInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export interface EmployeeRowProps {
  employee: Employee;

  onEdit: (employee: Employee) => void;

  onDelete: (employee: Employee) => void;

  onView: (id: string) => void;
}

export interface EmployeeSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  error?: string;
  options: string[];
}

export interface DeleteEmployeeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  employeeName?: string;
}

export interface EmployeeActionsProps {
  onEdit: () => void;

  onDelete: () => void;
}

export interface EmployeeFormProps {
  mode: "create" | "edit";
  onCancel: () => void;
  employee?: Employee | null;
  onSuccess: () => void;
}

export interface EmployeeModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: "create" | "edit";
  employee?: Employee | null;
  onSuccess: () => void;
}

export interface EmployeesHeaderProps {
  onAddEmployee: () => void;
}

export interface EmployeesTableProps {
  onEdit: (employee: Employee) => void;
  onDelete: (employee: Employee) => void;
  onView: (id: string) => void;
}

export interface EmployeeStatusProps {
  status: "Active" | "Inactive" | "Vacation";
}

export interface EmployeeDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  employee: Employee | null;
}

export interface GetEmployeesParams {
  page: number;
  limit: number;
}

export interface GetEmployeesResponse {
  users: Employee[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface EmployeePaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}
