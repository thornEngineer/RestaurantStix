import { store } from "../store/store";
import api from "./api";
import { refreshUser } from "../store/auth/authThunk";
import { clearSession } from "../store/auth/authSlice";

api.interceptors.request.use(
  (config) => {
    const token = store.getState().auth.accessToken;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    if (!originalRequest) {
      return Promise.reject(error);
    }

    if (
      error.response?.status === 401 &&
      originalRequest.url !== "/auth/refresh" &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;

      const refreshToken = store.getState().auth.refreshToken;

      if (!refreshToken) {
        store.dispatch(clearSession());

        return Promise.reject(error);
      }

      const result = await store.dispatch(refreshUser(refreshToken));

      if (refreshUser.fulfilled.match(result)) {
        const accessToken = store.getState().auth.accessToken;

        if (accessToken) {
          originalRequest.headers.Authorization = `Bearer ${accessToken}`;
        }

        return api(originalRequest);
      }

      store.dispatch(clearSession());

      return Promise.reject(error);
    }

    return Promise.reject(error);
  },
);

export default api;
