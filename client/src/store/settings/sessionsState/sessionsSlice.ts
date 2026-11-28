import { createSlice } from "@reduxjs/toolkit";
import { sessionsInitialState } from "./sessionsInitialState";
import { getSessions, logoutOtherSessions } from "../settingsThunk";

const sessionsSlice = createSlice({
  name: "sessions",

  initialState: sessionsInitialState,

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(getSessions.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })

      .addCase(getSessions.fulfilled, (state, action) => {
        state.isLoading = false;
        state.sessions = action.payload;
      })

      .addCase(getSessions.rejected, (state, action) => {
        state.isLoading = false;
        state.error =
          typeof action.payload === "string"
            ? action.payload
            : "Failed to get sessions";
      })

      .addCase(logoutOtherSessions.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })

      .addCase(logoutOtherSessions.fulfilled, (state) => {
        state.isLoading = false;

        state.sessions = state.sessions.filter((session) => session.isCurrent);
      })

      .addCase(logoutOtherSessions.rejected, (state, action) => {
        state.isLoading = false;
        state.error =
          typeof action.payload === "string"
            ? action.payload
            : "Failed to logout other sessions";
      });
  },
});

export default sessionsSlice.reducer;
