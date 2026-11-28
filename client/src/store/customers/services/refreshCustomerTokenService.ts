import api from "../../../api/api";
import type { CustomerRefreshResponse } from "../../../interfaces/Customer.interface";

export const refreshCustomerTokenService = async (
  refreshToken: string,
): Promise<CustomerRefreshResponse> => {
  const { data } = await api.post("/customers/refresh", {
    refreshToken,
  });

  return {
    accessToken: data.accessToken,
    refreshToken: data.refreshToken,
  };
};
