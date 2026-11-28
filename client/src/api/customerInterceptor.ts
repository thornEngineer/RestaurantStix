import { store } from "../store/store";
import api from "./api";

import { refreshCustomerToken } from "../store/customers/customerThunk";
import { clearCustomerSession } from "../store/customers/customerSlice";

api.interceptors.request.use(
  (config) => {
    const token = store.getState().customers.accessToken;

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
      originalRequest.url !== "/customers/refresh" &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;

      const refreshToken = store.getState().customers.refreshToken;

      if (!refreshToken) {
        store.dispatch(clearCustomerSession());

        return Promise.reject(error);
      }

      const result = await store.dispatch(refreshCustomerToken(refreshToken));

      if (refreshCustomerToken.fulfilled.match(result)) {
        const accessToken = store.getState().customers.accessToken;

        if (accessToken) {
          originalRequest.headers.Authorization = `Bearer ${accessToken}`;
        }

        return api(originalRequest);
      }

      store.dispatch(clearCustomerSession());

      return Promise.reject(error);
    }

    return Promise.reject(error);
  },
);

export default api;
