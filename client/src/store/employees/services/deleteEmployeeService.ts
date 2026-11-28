import api from "../../../api/interceptor";

export const deleteEmployeeService = async (id: string) => {
  await api.delete(`/users/${id}`);
};
