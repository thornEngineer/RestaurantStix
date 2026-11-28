import { createAsyncThunk } from "@reduxjs/toolkit";

import type { RegisterCustomerPayload } from "./payloads/RegisterCustomerPayload";
import type { LoginCustomerPayload } from "./payloads/LoginCustomerPayload";

import { registerCustomerService } from "./services/registerCustomerService";
import { loginCustomerService } from "./services/loginCustomerService";
import { logoutCustomerService } from "./services/logoutCustomerService";
import { refreshCustomerTokenService } from "./services/refreshCustomerTokenService";

export const registerCustomer = createAsyncThunk(
  "customers/registerCustomer",
  async (payload: RegisterCustomerPayload, thunkAPI) => {
    try {
      return await registerCustomerService(payload);
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Unknown error");
    }
  },
);

export const loginCustomer = createAsyncThunk(
  "customers/loginCustomer",
  async (payload: LoginCustomerPayload, thunkAPI) => {
    try {
      return await loginCustomerService(payload);
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Unknown error");
    }
  },
);

export const logoutCustomer = createAsyncThunk(
  "customers/logoutCustomer",
  async (_, thunkAPI) => {
    try {
      await logoutCustomerService();
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Unknown error");
    }
  },
);

export const refreshCustomerToken = createAsyncThunk(
  "customers/refreshCustomerToken",
  async (refreshToken: string, thunkAPI) => {
    try {
      return await refreshCustomerTokenService(refreshToken);
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Unknown error");
    }
  },
);
