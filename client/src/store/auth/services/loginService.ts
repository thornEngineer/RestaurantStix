import api from "../../../api/interceptor";
import type { LoginResponse } from "../../../interfaces/Login.interface";

import type { LoginPayload } from "../payloads/LoginPayload";

export const loginService = async (
  payload: LoginPayload,
): Promise<LoginResponse> => {
  const { data } = await api.post<LoginResponse>("/auth/login", payload);

  return data;
};
