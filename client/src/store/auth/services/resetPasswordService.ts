import api from "../../../api/api";
import type { ResetPasswordPayload } from "../payloads/ResetPasswordPayload";

export const resetPasswordService = async ({
  token,
  password,
}: ResetPasswordPayload) => {
  const { data } = await api.post(`/auth/reset-password/${token}`, {
    password,
  });

  return data;
};
