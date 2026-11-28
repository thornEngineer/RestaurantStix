import { createAsyncThunk } from "@reduxjs/toolkit";
import type { CreateDishPayload } from "./payloads/CreateDishPayload";
import { createDishService } from "./services/createDishService";
import { getDishesService } from "./services/getDishesService";
import type { UpdateDishPayload } from "./payloads/UpdateDishPayload";
import { updateDishService } from "./services/updateDishService";
import { deleteDishService } from "./services/deleteDishService";
import { uploadDishImageService } from "./services/uploadDishImageService";
import { getAllDishesService } from "./services/getAllDishesService";
import type { GetDishesParams } from "../../interfaces/Menu.interface";
import { getDishByIdService } from "./services/getDishByIdService";

export const createDish = createAsyncThunk(
  "menu/createDish",
  async (payload: CreateDishPayload, thunkAPI) => {
    try {
      return await createDishService(payload);
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Failed to create dish");
    }
  },
);

export const getAllDishes = createAsyncThunk(
  "menu/getAllDishes",
  async (_, thunkAPI) => {
    try {
      return await getAllDishesService();
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Failed to get all dishes");
    }
  },
);

export const getDishes = createAsyncThunk(
  "menu/getDishes",
  async (params: GetDishesParams, thunkAPI) => {
    try {
      return await getDishesService(params);
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Failed to get dishes");
    }
  },
);

export const getDishById = createAsyncThunk(
  "menu/getDishById",
  async (id: string, thunkAPI) => {
    try {
      return await getDishByIdService(id);
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Failed to get dish");
    }
  },
);

export const updateDish = createAsyncThunk(
  "menu/updateDish",
  async (payload: UpdateDishPayload, thunkAPI) => {
    try {
      return await updateDishService(payload);
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Failed to update dish");
    }
  },
);

export const uploadDishImage = createAsyncThunk(
  "menu/uploadDishImage",
  async ({ id, file }: { id: string; file: File }, thunkAPI) => {
    try {
      return await uploadDishImageService(id, file);
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Upload menu item image failed");
    }
  },
);

export const deleteDish = createAsyncThunk(
  "menu/deleteDish",
  async (id: string, thunkAPI) => {
    try {
      return await deleteDishService(id);
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Failed to delete dish");
    }
  },
);
