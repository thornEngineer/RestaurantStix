import { createAsyncThunk } from "@reduxjs/toolkit";
import type { CreateTablePayload } from "./payloads/CreateTablePayload";
import { createTableService } from "./services/createTableService";
import { updateTableService } from "./services/updateTableService";
import type { UpdateTablePayload } from "./payloads/UpdateTablePayload";
import { deleteTableService } from "./services/deleteTableService";
import { uploadTableImageService } from "./services/uploadTableImageService";
import { getAllTablesService } from "./services/getAllTablesService";
import type { GetTablesParams } from "../../interfaces/Table.interface";
import { getTablesService } from "./services/getTablesService";
import { getTableByIdService } from "./services/getTableByIdService";

export const createTable = createAsyncThunk(
  "tables/createTable",
  async (payload: CreateTablePayload, thunkAPI) => {
    try {
      return await createTableService(payload);
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Failed to create table");
    }
  },
);

export const getAllTables = createAsyncThunk(
  "tables/getAllTables",
  async (_, thunkAPI) => {
    try {
      return await getAllTablesService();
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Failed to get all tables");
    }
  },
);

export const getTables = createAsyncThunk(
  "tables/getTables",
  async (params: GetTablesParams, thunkAPI) => {
    try {
      return await getTablesService(params);
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Failed to get tables");
    }
  },
);

export const getTableById = createAsyncThunk(
  "tables/getTableById",
  async (id: string, thunkAPI) => {
    try {
      return await getTableByIdService(id);
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Failed to get table");
    }
  },
);

export const updateTable = createAsyncThunk(
  "tables/updateTable",
  async (payload: UpdateTablePayload, thunkAPI) => {
    try {
      return await updateTableService(payload);
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Failed to update table");
    }
  },
);

export const uploadTableImage = createAsyncThunk(
  "tables/uploadTableImage",
  async ({ id, file }: { id: string; file: File }, thunkAPI) => {
    try {
      return await uploadTableImageService(id, file);
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Upload restaurant table image failed");
    }
  },
);

export const deleteTable = createAsyncThunk(
  "tables/deleteTable",
  async (id: string, thunkAPI) => {
    try {
      return await deleteTableService(id);
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Failed to delete table");
    }
  },
);
