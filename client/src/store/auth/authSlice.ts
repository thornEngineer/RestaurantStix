import { createSlice } from "@reduxjs/toolkit";
import { authInitialState } from "./authInitialState";
import {
  forgotPasswordUser,
  loginUser,
  logoutUser,
  refreshUser,
  registerUser,
  resetPasswordUser,
  verifyTwoFactorLogin,
} from "./authThunk";

const authSlice = createSlice({
  name: "auth",
  initialState: authInitialState,
  reducers: {
    clearSession(state) {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
      state.isAuthenticated = false;
      state.requiresTwoFactor = false;
      state.twoFactorToken = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => {
        ((state.isLoading = true), (state.error = null));
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.isLoading = false;

        state.user = action.payload.user;

        state.accessToken = action.payload.accessToken;
        state.refreshToken = action.payload.refreshToken;

        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(registerUser.rejected, (state, action) => {
        ((state.isLoading = false),
          (state.error =
            typeof action.payload === "string"
              ? action.payload
              : "Unknown error"));
      })
      .addCase(loginUser.pending, (state) => {
        ((state.isLoading = true), (state.error = null));
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.error = null;

        if ("user" in action.payload) {
          state.user = action.payload.user;
          state.accessToken = action.payload.accessToken;
          state.refreshToken = action.payload.refreshToken;

          state.requiresTwoFactor = false;
          state.twoFactorToken = null;
          state.isAuthenticated = true;

          return;
        }

        state.requiresTwoFactor = true;
        state.twoFactorToken = action.payload.twoFactorToken ?? null;

        state.user = null;
        state.accessToken = null;
        state.refreshToken = null;
        state.isAuthenticated = false;
      })
      .addCase(loginUser.rejected, (state, action) => {
        ((state.isLoading = false),
          (state.requiresTwoFactor = false),
          (state.twoFactorToken = null),
          (state.error =
            typeof action.payload === "string"
              ? action.payload
              : "Unknown error"));
      })
      .addCase(verifyTwoFactorLogin.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(verifyTwoFactorLogin.fulfilled, (state, action) => {
        state.isLoading = false;

        state.user = action.payload.user;
        state.accessToken = action.payload.accessToken;
        state.refreshToken = action.payload.refreshToken;

        state.requiresTwoFactor = false;
        state.twoFactorToken = null;

        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(verifyTwoFactorLogin.rejected, (state, action) => {
        state.isLoading = false;

        state.error =
          typeof action.payload === "string"
            ? action.payload
            : "Invalid two-factor authentication code";
      })
      .addCase(logoutUser.pending, (state) => {
        ((state.isLoading = true), (state.error = null));
      })
      .addCase(logoutUser.fulfilled, (state) => {
        ((state.isLoading = false),
          (state.user = null),
          (state.accessToken = null),
          (state.refreshToken = null),
          (state.requiresTwoFactor = false),
          (state.twoFactorToken = null),
          (state.isAuthenticated = false),
          (state.error = null));
      })
      .addCase(logoutUser.rejected, (state, action) => {
        ((state.isLoading = false),
          (state.error =
            typeof action.payload === "string"
              ? action.payload
              : "Unknown error"));
      })
      .addCase(refreshUser.pending, (state) => {
        ((state.isLoading = true), (state.error = null));
      })
      .addCase(refreshUser.fulfilled, (state, action) => {
        ((state.isLoading = false),
          (state.accessToken = action.payload.accessToken),
          (state.refreshToken = action.payload.refreshToken),
          (state.error = null));
      })
      .addCase(refreshUser.rejected, (state, action) => {
        state.isLoading = false;

        state.error =
          typeof action.payload === "string" ? action.payload : "Unknown error";
      })
      .addCase(forgotPasswordUser.pending, (state) => {
        ((state.isLoading = true), (state.error = null));
      })
      .addCase(forgotPasswordUser.fulfilled, (state) => {
        ((state.isLoading = false), (state.error = null));
      })
      .addCase(forgotPasswordUser.rejected, (state, action) => {
        ((state.isLoading = false), (state.error = action.payload as string));
      })
      .addCase(resetPasswordUser.pending, (state) => {
        ((state.isLoading = true), (state.error = null));
      })
      .addCase(resetPasswordUser.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(resetPasswordUser.rejected, (state, action) => {
        ((state.isLoading = false), (state.error = action.payload as string));
      });
  },
});

export const { clearSession } = authSlice.actions;

export default authSlice.reducer;
