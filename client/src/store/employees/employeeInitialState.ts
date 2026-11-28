import type { Employee } from "../../interfaces/Employee.interface";

export interface EmployeeState {
  employees: Employee[];
  selectedEmployee: Employee | null;
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  isLoading: boolean;
  error: string | null;
}

export const employeeInitialState: EmployeeState = {
  employees: [],
  selectedEmployee: null,
  page: 1,
  limit: 10,
  total: 0,
  totalPages: 0,
  isLoading: false,
  error: null,
};
