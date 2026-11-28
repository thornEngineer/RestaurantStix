import type { EmployeeRole } from "../enums/EmployeeRole";
import type { EmployeeStatus } from "../enums/EmployeeStatus";

export interface CreateEmployeePayload {
  firstName: string;
  lastName: string;

  email: string;
  phone: string;

  role: EmployeeRole;
  status: EmployeeStatus;

  password: string;
  confirmPassword: string;
}
