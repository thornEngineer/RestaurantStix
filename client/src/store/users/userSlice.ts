import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { userInitialState, type UserState } from "./userInitialState";
import {
  changePassword,
  getCurrentUser,
  updateCurrentUser,
  uploadAvatar,
} from "./userThunk";
import type { UpdateCurrentUserPayload } from "./payloads/UpdateCurrentUserPayload";
import type { User } from "../../interfaces/User.interface";

const userSlice = createSlice({
  name: "users",
  initialState: userInitialState,
  reducers: {
    setUser: (state, action: PayloadAction<UserState["user"]>) => {
      state.user = action.payload;
    },

    clearUser: (state) => {
      state.user = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(updateCurrentUser.pending, (state) => {
        ((state.isLoading = true), (state.error = null));
      })
      .addCase(
        updateCurrentUser.fulfilled,
        (state, action: PayloadAction<UpdateCurrentUserPayload>) => {
          state.isLoading = false;
          if (state.user) {
            state.user = {
              ...state.user,
              ...action.payload,
            };
          }
        },
      )
      .addCase(updateCurrentUser.rejected, (state, action) => {
        ((state.isLoading = false), (state.error = action.payload as string));
      })
      .addCase(uploadAvatar.pending, (state) => {
        ((state.isLoading = true), (state.error = null));
      })
      .addCase(uploadAvatar.fulfilled, (state, action) => {
        state.isLoading = false;

        if (state.user) {
          state.user.avatar = action.payload.avatar;
        }
      })
      .addCase(uploadAvatar.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(getCurrentUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(
        getCurrentUser.fulfilled,
        (state, action: PayloadAction<User | null>) => {
          state.isLoading = false;
          state.user = action.payload;
        },
      )
      .addCase(getCurrentUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(changePassword.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })

      .addCase(changePassword.fulfilled, (state) => {
        state.isLoading = false;
      })

      .addCase(changePassword.rejected, (state, action) => {
        state.isLoading = false;
        state.error = (action.payload as string) ?? "Failed to change password";
      });
  },
});

export const { setUser, clearUser } = userSlice.actions;

export default userSlice.reducer;
