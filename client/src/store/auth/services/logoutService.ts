import api from "../../../api/interceptor";

export const logoutService = async () => {
  const { data } = await api.post("/auth/logout");

  return data;
};
