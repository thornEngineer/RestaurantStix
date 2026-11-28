import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { reservationInitialState } from "./reservationInitialState";
import {
  createReservation,
  deleteReservation,
  getReservationById,
  getReservations,
  updateReservation,
} from "./reservationThunk";
import type {
  GetReservationsResponse,
  Reservation,
} from "../../interfaces/Reservation.interface";

const reservationSlice = createSlice({
  name: "reservations",
  initialState: reservationInitialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createReservation.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(
        createReservation.fulfilled,
        (state, action: PayloadAction<Reservation>) => {
          state.isLoading = false;
          state.reservations.unshift(action.payload);
          state.total += 1;
        },
      )
      .addCase(createReservation.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(getReservations.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(
        getReservations.fulfilled,
        (state, action: PayloadAction<GetReservationsResponse>) => {
          state.isLoading = false;

          state.reservations = action.payload.reservations;

          state.page = action.payload.pagination.page;
          state.limit = action.payload.pagination.limit;
          state.total = action.payload.pagination.total;
          state.totalPages = action.payload.pagination.totalPages;
        },
      )
      .addCase(getReservations.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(getReservationById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getReservationById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.selectedReservation = action.payload;
      })
      .addCase(getReservationById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(updateReservation.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(
        updateReservation.fulfilled,
        (state, action: PayloadAction<Reservation>) => {
          state.isLoading = false;

          const index = state.reservations.findIndex(
            (reservation) => reservation.id === action.payload.id,
          );

          if (index !== -1) {
            state.reservations[index] = action.payload;
          }
        },
      )
      .addCase(updateReservation.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(deleteReservation.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(deleteReservation.fulfilled, (state, action) => {
        state.isLoading = false;

        state.reservations = state.reservations.filter(
          (reservation) => reservation.id !== action.payload,
        );

        state.total -= 1;
      })
      .addCase(deleteReservation.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export default reservationSlice.reducer;
