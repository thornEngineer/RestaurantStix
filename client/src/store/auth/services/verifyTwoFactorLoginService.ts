import api from "../../../api/interceptor";
import type {
  VerifyTwoFactorLoginPayload,
  VerifyTwoFactorLoginResponse,
} from "../../../interfaces/Login.interface";

export const verifyTwoFactorLoginService = async (
  payload: VerifyTwoFactorLoginPayload,
): Promise<VerifyTwoFactorLoginResponse> => {
  const { data } = await api.post<VerifyTwoFactorLoginResponse>(
    "/auth/2fa/login/verify",
    payload,
  );

  return data;
};
