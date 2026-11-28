import api from "../../../api/interceptor";

export const logoutOtherSessionsService = async () => {
  const response = await api.delete("/auth/sessions");

  return response.data;
};
