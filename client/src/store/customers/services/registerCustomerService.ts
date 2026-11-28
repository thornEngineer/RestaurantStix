import api from "../../../api/customerInterceptor";
import type { CustomerAuthResponse } from "../../../interfaces/Customer.interface";
import type { RegisterCustomerPayload } from "../payloads/RegisterCustomerPayload";

export const registerCustomerService = async (
  payload: RegisterCustomerPayload,
): Promise<CustomerAuthResponse> => {
  const { data } = await api.post("/customers/register", payload);

  return {
    customer: data.customer,
    accessToken: data.accessToken,
    refreshToken: data.refreshToken,
  };
};
