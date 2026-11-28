import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { tableInitialState } from "./tableInitialState";
import {
  createTable,
  deleteTable,
  getAllTables,
  getTableById,
  getTables,
  updateTable,
  uploadTableImage,
} from "./tableThunk";
import type {
  GetTablesResponse,
  Table,
} from "../../interfaces/Table.interface";

const tableSlice = createSlice({
  name: "tables",
  initialState: tableInitialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createTable.pending, (state) => {
        ((state.isLoading = true), (state.error = null));
      })
      .addCase(createTable.fulfilled, (state) => {
        ((state.isLoading = false), (state.total += 1));
      })
      .addCase(createTable.rejected, (state, action) => {
        ((state.isLoading = false), (state.error = action.payload as string));
      })
      .addCase(getAllTables.pending, (state) => {
        ((state.isLoading = true), (state.error = null));
      })
      .addCase(getAllTables.fulfilled, (state, action) => {
        ((state.isLoading = false), (state.allTables = action.payload));
      })
      .addCase(getAllTables.rejected, (state, action) => {
        ((state.isLoading = false), (state.error = action.payload as string));
      })
      .addCase(getTables.pending, (state) => {
        ((state.isLoading = true), (state.error = null));
      })
      .addCase(
        getTables.fulfilled,
        (state, action: PayloadAction<GetTablesResponse>) => {
          ((state.isLoading = false),
            (state.tables = action.payload.restaurantTables),
            (state.page = action.payload.pagination.page),
            (state.limit = action.payload.pagination.limit),
            (state.total = action.payload.pagination.total),
            (state.totalPages = action.payload.pagination.totalPages));
        },
      )
      .addCase(getTables.rejected, (state, action) => {
        ((state.isLoading = false), (state.error = action.payload as string));
      })
      .addCase(getTableById.pending, (state) => {
        ((state.isLoading = true), (state.error = null));
      })
      .addCase(getTableById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.selectedTable = action.payload;
      })
      .addCase(getTableById.rejected, (state, action) => {
        ((state.isLoading = false), (state.error = action.payload as string));
      })
      .addCase(updateTable.pending, (state) => {
        ((state.isLoading = true), (state.error = null));
      })
      .addCase(updateTable.fulfilled, (state, action: PayloadAction<Table>) => {
        state.isLoading = false;

        const index = state.tables.findIndex(
          (table) => table.id === action.payload.id,
        );
        if (index !== -1) {
          state.tables[index] = action.payload;
        }
      })
      .addCase(updateTable.rejected, (state, action) => {
        ((state.isLoading = false), (state.error = action.payload as string));
      })
      .addCase(uploadTableImage.pending, (state) => {
        ((state.isLoading = true), (state.error = null));
      })
      .addCase(
        uploadTableImage.fulfilled,
        (state, action: PayloadAction<Table>) => {
          state.isLoading = false;

          const index = state.tables.findIndex(
            (table) => table.id === action.payload.id,
          );
          if (index !== -1) {
            state.tables[index] = action.payload;
          }
        },
      )
      .addCase(uploadTableImage.rejected, (state, action) => {
        ((state.isLoading = false), (state.error = action.payload as string));
      })
      .addCase(deleteTable.pending, (state) => {
        ((state.isLoading = true), (state.error = null));
      })
      .addCase(deleteTable.fulfilled, (state, action) => {
        state.isLoading = false;

        state.tables = state.tables.filter(
          (table) => table.id !== action.payload,
        );

        state.total -= 1;
      })
      .addCase(deleteTable.rejected, (state, action) => {
        ((state.isLoading = false), (state.error = action.payload as string));
      });
  },
});

export default tableSlice.reducer;
