import api from "../../../api/interceptor";

export interface DisableTwoFactorPayload {
  code: string;
}

export const disableTwoFactorService = async (
  payload: DisableTwoFactorPayload,
) => {
  const { data } = await api.post("/auth/2fa/disable", payload);

  return data;
};
