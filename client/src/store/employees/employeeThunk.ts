import { createAsyncThunk } from "@reduxjs/toolkit";
import type { CreateEmployeePayload } from "./payloads/CreateEmployeePayload";
import { createEmployeeService } from "./services/createEmployeeService";
import { getEmployeesService } from "./services/getEmployeesService";

import { updateEmployeeService } from "./services/updateEmployeeService";
import { deleteEmployeeService } from "./services/deleteEmployeeService";
import { getEmployeeByIdService } from "./services/getEmployeeByIdService";
import type { GetEmployeesParams } from "../../interfaces/Employee.interface";
import type { UpdateEmployeeAction } from "./payloads/UpdateEmployeeAction";

export const createEmployee = createAsyncThunk(
  "employees/createEmployee",
  async (payload: CreateEmployeePayload, thunkAPI) => {
    try {
      return await createEmployeeService(payload);
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Failed to create employee");
    }
  },
);

export const getEmployees = createAsyncThunk(
  "employees/getEmployees",
  async (params: GetEmployeesParams, thunkAPI) => {
    try {
      return await getEmployeesService(params);
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Failed to get employees");
    }
  },
);

export const getEmployeeById = createAsyncThunk(
  "employees/getEmployeeById",
  async (id: string, thunkAPI) => {
    try {
      return await getEmployeeByIdService(id);
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Failed to get employee");
    }
  },
);

export const updateEmployee = createAsyncThunk(
  "employees/updateEmployee",
  async ({ id, data }: UpdateEmployeeAction, thunkAPI) => {
    try {
      return await updateEmployeeService(id, data);
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Failed to update employee");
    }
  },
);

export const deleteEmployee = createAsyncThunk(
  "employees/deleteEmployee",
  async (id: string, thunkAPI) => {
    try {
      await deleteEmployeeService(id);

      return id;
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Failed to delete employee");
    }
  },
);
