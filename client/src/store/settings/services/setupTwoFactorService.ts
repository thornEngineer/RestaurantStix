import api from "../../../api/interceptor";

interface SetupTwoFactorResponse {
  success: boolean;
  secret: string;
  qrCode: string;
}

export const setupTwoFactorService =
  async (): Promise<SetupTwoFactorResponse> => {
    const { data } = await api.post<SetupTwoFactorResponse>("/auth/2fa/setup");

    return data;
  };
