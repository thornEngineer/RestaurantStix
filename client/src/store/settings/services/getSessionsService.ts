import api from "../../../api/interceptor";

export const getSessionsService = async () => {
  const response = await api.get("/auth/sessions");

  return response.data.sessions;
};
