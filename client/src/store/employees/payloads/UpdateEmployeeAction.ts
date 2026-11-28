import type { UpdateEmployeePayload } from "../../../interfaces/Employee.interface";

export type UpdateEmployeeAction = {
  id: string;
  data: UpdateEmployeePayload;
};
