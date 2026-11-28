import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { employeeInitialState } from "./employeeInitialState";
import {
  createEmployee,
  deleteEmployee,
  getEmployeeById,
  getEmployees,
  updateEmployee,
} from "./employeeThunk";
import type { GetEmployeesResponse } from "../../interfaces/Employee.interface";

const employeeSlice = createSlice({
  name: "employees",
  initialState: employeeInitialState,

  reducers: {
    updateEmployeeLocal(state, action) {
      const employee = state.employees.find(
        (employee) => employee.id === action.payload.id,
      );

      if (!employee) return;

      employee.firstName = action.payload.firstName;
      employee.lastName = action.payload.lastName;
      employee.phone = action.payload.phone;
      employee.avatar = action.payload.avatar;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(createEmployee.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })

      .addCase(createEmployee.fulfilled, (state, action) => {
        state.isLoading = false;
        state.employees.push(action.payload);
      })

      .addCase(createEmployee.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })

      .addCase(getEmployees.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })

      .addCase(
        getEmployees.fulfilled,
        (state, action: PayloadAction<GetEmployeesResponse>) => {
          ((state.isLoading = false),
            (state.employees = action.payload.users),
            (state.page = action.payload.pagination.page),
            (state.limit = action.payload.pagination.limit),
            (state.total = action.payload.pagination.total),
            (state.totalPages = action.payload.pagination.totalPages));
        },
      )

      .addCase(getEmployees.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(getEmployeeById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })

      .addCase(getEmployeeById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.selectedEmployee = action.payload;
      })

      .addCase(getEmployeeById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(updateEmployee.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })

      .addCase(updateEmployee.fulfilled, (state, action) => {
        state.isLoading = false;

        const employee = state.employees.find(
          (employee) => employee.id === action.payload.id,
        );

        if (!employee) return;

        employee.firstName = action.payload.firstName;
        employee.lastName = action.payload.lastName;
        employee.email = action.payload.email;
        employee.phone = action.payload.phone;
        employee.role = action.payload.role;
        employee.status = action.payload.status;
      })

      .addCase(updateEmployee.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })

      .addCase(deleteEmployee.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })

      .addCase(deleteEmployee.fulfilled, (state, action) => {
        state.isLoading = false;
        state.employees = state.employees.filter(
          (employee) => employee.id !== action.payload,
        );
      })

      .addCase(deleteEmployee.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { updateEmployeeLocal } = employeeSlice.actions;

export default employeeSlice.reducer;
