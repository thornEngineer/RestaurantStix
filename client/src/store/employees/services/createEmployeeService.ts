import api from "../../../api/interceptor";
import type { CreateEmployeePayload } from "../payloads/CreateEmployeePayload";

export const createEmployeeService = async (payload: CreateEmployeePayload) => {
  const { data } = await api.post("/users", payload);

  return data;
};
