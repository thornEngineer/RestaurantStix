import api from "../../../api/api";

export const refreshService = async (refreshToken: string) => {
  const { data } = await api.post("/auth/refresh", {
    refreshToken,
  });

  return {
    accessToken: data.accessToken,
    refreshToken: data.refreshToken,
  };
};
