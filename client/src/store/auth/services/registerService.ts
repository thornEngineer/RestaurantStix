import api from "../../../api/interceptor";
import type { RegisterPayload } from "../payloads/RegisterPayload";

export const registerService = async (payload: RegisterPayload) => {
  const { data } = await api.post("/auth/register", payload);

  return {
    user: data.user,
    accessToken: data.accessToken,
    refreshToken: data.refreshToken,
  };
};
