import api from "../../../api/interceptor";

interface VerifyTwoFactorPayload {
  code: string;
}

interface VerifyTwoFactorResponse {
  success: boolean;
  message: string;
}

export const verifyTwoFactorService = async (
  payload: VerifyTwoFactorPayload,
): Promise<VerifyTwoFactorResponse> => {
  const { data } = await api.post<VerifyTwoFactorResponse>(
    "/auth/2fa/verify",
    payload,
  );

  return data;
};
