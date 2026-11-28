import { createAsyncThunk } from "@reduxjs/toolkit";

import type { CreateReservationPayload } from "./payloads/CreateReservationPayload";
import type { UpdateReservationPayload } from "./payloads/UpdateReservationPayload";

import { createReservationService } from "./services/createReservationService";
import { deleteReservationService } from "./services/deleteReservationService";
import { getReservationsService } from "./services/getReservationsService";
import { updateReservationService } from "./services/updateReservationService";
import type { GetReservationsParams } from "../../interfaces/Reservation.interface";
import { getReservationByIdService } from "./services/getReservationByIdService";

export const createReservation = createAsyncThunk(
  "reservations/createReservation",
  async (payload: CreateReservationPayload, thunkAPI) => {
    try {
      return await createReservationService(payload);
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Failed to create reservation");
    }
  },
);

export const getReservations = createAsyncThunk(
  "reservations/getReservations",
  async (params: GetReservationsParams, thunkAPI) => {
    try {
      return await getReservationsService(params);
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Failed to get reservations");
    }
  },
);

export const getReservationById = createAsyncThunk(
  "reservations/getReservationById",
  async (id: string, thunkAPI) => {
    try {
      return await getReservationByIdService(id);
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Failed to get reservation");
    }
  },
);

export const updateReservation = createAsyncThunk(
  "reservations/updateReservation",
  async (payload: UpdateReservationPayload, thunkAPI) => {
    try {
      return await updateReservationService(payload);
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Failed to update reservation");
    }
  },
);

export const deleteReservation = createAsyncThunk(
  "reservations/deleteReservation",
  async (id: string, thunkAPI) => {
    try {
      await deleteReservationService(id);

      return id;
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Failed to delete reservation");
    }
  },
);
