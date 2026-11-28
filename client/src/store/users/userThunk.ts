import { createAsyncThunk } from "@reduxjs/toolkit";
import type { ChangePasswordPayload } from "./payloads/ChangePasswordPayload";
import { changePasswordService } from "./services/changePasswordService";
import { updateCurrentUserService } from "./services/updateCurrentUserService";
import { getCurrentUserService } from "./services/getCurrentUserService";
import type { UpdateCurrentUserPayload } from "./payloads/UpdateCurrentUserPayload";
import { uploadAvatarService } from "./services/uploadAvatarService";

export const updateCurrentUser = createAsyncThunk(
  "users/updateCurrentUser",
  async (payload: UpdateCurrentUserPayload, thunkAPI) => {
    try {
      await updateCurrentUserService(payload);

      return payload;
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Failed to update user");
    }
  },
);

export const uploadAvatar = createAsyncThunk(
  "users/uploadAvatar",
  async ({ id, file }: { id: string; file: File }, thunkAPI) => {
    try {
      return await uploadAvatarService(id, file);
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Upload avatar failed");
    }
  },
);

export const getCurrentUser = createAsyncThunk(
  "users/getCurrentUser",
  async (_, thunkAPI) => {
    try {
      return await getCurrentUserService();
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Failed to get user");
    }
  },
);

export const changePassword = createAsyncThunk<
  void,
  ChangePasswordPayload,
  { rejectValue: string }
>("users/changePassword", async (payload, { rejectWithValue }) => {
  try {
    await changePasswordService(payload);
  } catch (error) {
    if (error instanceof Error) {
      return rejectWithValue(error.message);
    }

    return rejectWithValue("Failed to change password");
  }
});
