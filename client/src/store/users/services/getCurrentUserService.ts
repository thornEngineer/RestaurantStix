import api from "../../../api/interceptor";

export const getCurrentUserService = async () => {
  const { data } = await api.get("users/me");

  return data.user;
};
