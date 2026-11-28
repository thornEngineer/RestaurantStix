import api from "../../../api/customerInterceptor";

export const logoutCustomerService = async (): Promise<{
  message: string;
}> => {
  const { data } = await api.post("/customers/logout");

  return data;
};
