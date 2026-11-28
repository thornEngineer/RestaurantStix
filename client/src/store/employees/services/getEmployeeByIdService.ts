import api from "../../../api/interceptor";

export const getEmployeeByIdService = async (id: string) => {
  const { data } = await api.get(`/users/${id}`);

  return data.user;
};
