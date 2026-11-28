import { createAsyncThunk } from "@reduxjs/toolkit";
import type { RegisterPayload } from "./payloads/RegisterPayload";
import { registerService } from "./services/registerService";
import type { LoginPayload } from "./payloads/LoginPayload";
import { loginService } from "./services/loginService";
import { logoutService } from "./services/logoutService";
import { forgotPasswordService } from "./services/forgotPasswordService";
import type { ResetPasswordPayload } from "./payloads/ResetPasswordPayload";
import { resetPasswordService } from "./services/resetPasswordService";
import { refreshService } from "./services/refreshService";
import { verifyTwoFactorLoginService } from "./services/verifyTwoFactorLoginService";
import { disableTwoFactorService } from "./services/disableTwoFactorService";
import type { VerifyTwoFactorLoginPayload } from "../../interfaces/Login.interface";

export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async (payload: RegisterPayload, thunkAPI) => {
    try {
      return await registerService(payload);
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Unknown error");
    }
  },
);

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (payload: LoginPayload, thunkAPI) => {
    try {
      return await loginService(payload);
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Unknown error");
    }
  },
);

export const verifyTwoFactorLogin = createAsyncThunk(
  "auth/verifyTwoFactorLogin",
  async (payload: VerifyTwoFactorLoginPayload, thunkAPI) => {
    try {
      return await verifyTwoFactorLoginService(payload);
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Unknown error");
    }
  },
);

export const disableTwoFactor = createAsyncThunk(
  "auth/disableTwoFactor",
  async (code: string, thunkAPI) => {
    try {
      return await disableTwoFactorService({
        code,
      });
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue(
        "Failed to disable two-factor authentication",
      );
    }
  },
);

export const logoutUser = createAsyncThunk(
  "auth/logoutUser",
  async (_, thunkAPI) => {
    try {
      await logoutService();
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Unknown error");
    }
  },
);

export const refreshUser = createAsyncThunk(
  "auth/refreshUser",
  async (refreshToken: string, thunkAPI) => {
    try {
      return await refreshService(refreshToken);
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Unknown error");
    }
  },
);

export const forgotPasswordUser = createAsyncThunk(
  "auth/forgotPasswordUser",
  async (email: string, thunkAPI) => {
    try {
      await forgotPasswordService(email);
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Unknown error");
    }
  },
);

export const resetPasswordUser = createAsyncThunk(
  "auth/resetPasswordUser",
  async (payload: ResetPasswordPayload, thunkAPI) => {
    try {
      await resetPasswordService(payload);
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Unknown error");
    }
  },
);
