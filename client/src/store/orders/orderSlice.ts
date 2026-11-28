import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { orderInitialState } from "./orderInitialState";
import {
  createOrder,
  deleteOrder,
  getOrderById,
  getOrders,
  updateOrder,
} from "./orderThunk";
import type {
  GetOrdersResponse,
  Order,
} from "../../interfaces/Order.interface";

const orderSlice = createSlice({
  name: "orders",
  initialState: orderInitialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createOrder.pending, (state) => {
        ((state.isLoading = true), (state.error = null));
      })
      .addCase(createOrder.fulfilled, (state, action: PayloadAction<Order>) => {
        ((state.isLoading = false),
          state.orders.unshift(action.payload),
          (state.total += 1));
      })
      .addCase(createOrder.rejected, (state, action) => {
        ((state.isLoading = false), (state.error = action.payload as string));
      })
      .addCase(getOrders.pending, (state) => {
        ((state.isLoading = true), (state.error = null));
      })
      .addCase(
        getOrders.fulfilled,
        (state, action: PayloadAction<GetOrdersResponse>) => {
          state.isLoading = false;

          state.orders = action.payload.orders;
          state.page = action.payload.pagination.page;
          state.limit = action.payload.pagination.limit;
          state.total = action.payload.pagination.total;
          state.totalPages = action.payload.pagination.totalPages;
        },
      )
      .addCase(getOrders.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(getOrderById.pending, (state) => {
        ((state.isLoading = true), (state.error = null));
      })
      .addCase(getOrderById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.selectedOrder = action.payload;
      })
      .addCase(getOrderById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(updateOrder.pending, (state) => {
        ((state.isLoading = true), (state.error = null));
      })
      .addCase(updateOrder.fulfilled, (state, action: PayloadAction<Order>) => {
        state.isLoading = false;
        const index = state.orders.findIndex(
          (order) => order.id === action.payload.id,
        );

        if (index !== -1) {
          state.orders[index] = action.payload;
        }
      })
      .addCase(updateOrder.rejected, (state, action) => {
        ((state.isLoading = false), (state.error = action.payload as string));
      })
      .addCase(deleteOrder.pending, (state) => {
        ((state.isLoading = true), (state.error = null));
      })
      .addCase(deleteOrder.fulfilled, (state, action) => {
        ((state.isLoading = false),
          (state.orders = state.orders.filter(
            (order) => order.id !== action.payload,
          )));

        state.total -= 1;
      })
      .addCase(deleteOrder.rejected, (state, action) => {
        ((state.isLoading = false), (state.error = action.payload as string));
      });
  },
});

export default orderSlice.reducer;
