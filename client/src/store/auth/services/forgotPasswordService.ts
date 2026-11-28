import api from "../../../api/interceptor";

export const forgotPasswordService = async (email: string) => {
  const { data } = await api.post("/auth/forgot-password", {
    email,
  });

  return data;
};
