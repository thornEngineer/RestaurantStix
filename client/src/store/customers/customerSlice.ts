import { createSlice } from "@reduxjs/toolkit";

import { customerInitialState } from "./customerInitialState";

import {
  registerCustomer,
  loginCustomer,
  logoutCustomer,
  refreshCustomerToken,
} from "./customerThunk";

const customerSlice = createSlice({
  name: "customer",
  initialState: customerInitialState,

  reducers: {
    clearCustomerSession: (state) => {
      state.customer = null;
      state.accessToken = null;
      state.refreshToken = null;
      state.isAuthenticated = false;
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(registerCustomer.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(registerCustomer.fulfilled, (state, action) => {
        state.isLoading = false;
        state.customer = action.payload.customer;
        state.accessToken = action.payload.accessToken;
        state.refreshToken = action.payload.refreshToken;
        state.isAuthenticated = true;
      })
      .addCase(registerCustomer.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })

      .addCase(loginCustomer.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginCustomer.fulfilled, (state, action) => {
        state.isLoading = false;
        state.customer = action.payload.customer;
        state.accessToken = action.payload.accessToken;
        state.refreshToken = action.payload.refreshToken;
        state.isAuthenticated = true;
      })
      .addCase(loginCustomer.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })

      .addCase(logoutCustomer.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(logoutCustomer.fulfilled, (state) => {
        state.isLoading = false;
        state.customer = null;
        state.accessToken = null;
        state.refreshToken = null;
        state.isAuthenticated = false;
      })
      .addCase(logoutCustomer.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })

      .addCase(refreshCustomerToken.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(refreshCustomerToken.fulfilled, (state, action) => {
        state.isLoading = false;
        state.accessToken = action.payload.accessToken;
        state.refreshToken = action.payload.refreshToken;
      })
      .addCase(refreshCustomerToken.rejected, (state, action) => {
        state.isLoading = false;
        state.customer = null;
        state.accessToken = null;
        state.refreshToken = null;
        state.isAuthenticated = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearCustomerSession } = customerSlice.actions;

export default customerSlice.reducer;
