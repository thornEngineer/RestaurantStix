import api from "../../../api/interceptor";
import type { UpdateEmployeePayload } from "../../../interfaces/Employee.interface";

export const updateEmployeeService = async (
  id: string,
  payload: UpdateEmployeePayload,
) => {
  const { data } = await api.put(`/users/${id}`, payload);

  return data.user;
};
