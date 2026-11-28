import api from "../../../api/customerInterceptor";
import type { CustomerAuthResponse } from "../../../interfaces/Customer.interface";
import type { LoginCustomerPayload } from "../payloads/LoginCustomerPayload";

export const loginCustomerService = async (
  payload: LoginCustomerPayload,
): Promise<CustomerAuthResponse> => {
  const { data } = await api.post<CustomerAuthResponse>(
    "/customers/login",
    payload,
  );

  return data;
};
