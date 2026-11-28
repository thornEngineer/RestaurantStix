import { createAsyncThunk } from "@reduxjs/toolkit";
import type { CreateOrderPayload } from "./payloads/CreateOrderPayload";
import { createOrderService } from "./services/createOrderService";
import { getOrdersService } from "./services/getOrdersService";
import type { UpdateOrderPayload } from "./payloads/UpdateOrderPayload";
import { updateOrderService } from "./services/updateOrderService";
import { deleteOrderService } from "./services/deleteOrderService";
import type { GetOrdersParams } from "../../interfaces/Order.interface";
import { getOrderByIdService } from "./services/getOrderByIdService";

export const createOrder = createAsyncThunk(
  "orders/createOrder",
  async (payload: CreateOrderPayload, thunkAPI) => {
    try {
      return await createOrderService(payload);
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Failed to create order");
    }
  },
);

export const getOrders = createAsyncThunk(
  "orders/getOrders",
  async (params: GetOrdersParams, thunkAPI) => {
    try {
      return await getOrdersService(params);
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Failed to get orders");
    }
  },
);

export const getOrderById = createAsyncThunk(
  "orders/getOrderById",
  async (id: string, thunkAPI) => {
    try {
      return await getOrderByIdService(id);
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Failed to get order");
    }
  },
);

export const updateOrder = createAsyncThunk(
  "orders/updateOrder",
  async (payload: UpdateOrderPayload, thunkAPI) => {
    try {
      return await updateOrderService(payload);
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Failed to update order");
    }
  },
);

export const deleteOrder = createAsyncThunk(
  "orders/deleteOrder",
  async (id: string, thunkAPI) => {
    try {
      await deleteOrderService(id);

      return id;
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Failed to delete order");
    }
  },
);
