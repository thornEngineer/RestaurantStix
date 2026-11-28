import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { dishInitialState } from "./dishInitialState";
import {
  createDish,
  deleteDish,
  getAllDishes,
  getDishById,
  getDishes,
  updateDish,
  uploadDishImage,
} from "./dishThunk";
import type { Dish, GetDishesResponse } from "../../interfaces/Menu.interface";

const dishSlice = createSlice({
  name: "menu",
  initialState: dishInitialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createDish.pending, (state) => {
        ((state.isLoading = true), (state.error = null));
      })
      .addCase(createDish.fulfilled, (state) => {
        ((state.isLoading = false), (state.total += 1));
      })
      .addCase(createDish.rejected, (state, action) => {
        ((state.isLoading = false), (state.error = action.payload as string));
      })
      .addCase(getAllDishes.pending, (state) => {
        ((state.isLoading = true), (state.error = null));
      })
      .addCase(getAllDishes.fulfilled, (state, action) => {
        ((state.isLoading = false), (state.allDishes = action.payload));
      })
      .addCase(getAllDishes.rejected, (state, action) => {
        ((state.isLoading = false), (state.error = action.payload as string));
      })
      .addCase(getDishes.pending, (state) => {
        ((state.isLoading = true), (state.error = null));
      })
      .addCase(
        getDishes.fulfilled,
        (state, action: PayloadAction<GetDishesResponse>) => {
          ((state.isLoading = false),
            ((state.dishes = action.payload.menuItems),
            (state.page = action.payload.pagination.page),
            (state.limit = action.payload.pagination.limit),
            (state.total = action.payload.pagination.total),
            (state.totalPages = action.payload.pagination.totalPages)));
        },
      )
      .addCase(getDishes.rejected, (state, action) => {
        ((state.isLoading = false), (state.error = action.payload as string));
      })
      .addCase(getDishById.pending, (state) => {
        ((state.isLoading = true), (state.error = null));
      })
      .addCase(getDishById.fulfilled, (state, action) => {
        ((state.isLoading = false), (state.selectedDish = action.payload));
      })
      .addCase(getDishById.rejected, (state, action) => {
        ((state.isLoading = false), (state.error = action.payload as string));
      })
      .addCase(updateDish.pending, (state) => {
        ((state.isLoading = true), (state.error = null));
      })
      .addCase(updateDish.fulfilled, (state, action: PayloadAction<Dish>) => {
        state.isLoading = false;
        const index = state.dishes.findIndex(
          (dish) => dish.id === action.payload.id,
        );
        if (index !== -1) {
          state.dishes[index] = action.payload;
        }
      })
      .addCase(updateDish.rejected, (state, action) => {
        ((state.isLoading = false), (state.error = action.payload as string));
      })
      .addCase(uploadDishImage.pending, (state) => {
        ((state.isLoading = true), (state.error = null));
      })
      .addCase(
        uploadDishImage.fulfilled,
        (state, action: PayloadAction<Dish>) => {
          state.isLoading = false;
          const index = state.dishes.findIndex(
            (dish) => dish.id === action.payload.id,
          );
          if (index !== -1) {
            state.dishes[index] = action.payload;
          }
        },
      )
      .addCase(uploadDishImage.rejected, (state, action) => {
        ((state.isLoading = false), (state.error = action.payload as string));
      })
      .addCase(deleteDish.pending, (state) => {
        ((state.isLoading = true), (state.error = null));
      })
      .addCase(deleteDish.fulfilled, (state, action) => {
        ((state.isLoading = false),
          (state.dishes = state.dishes.filter(
            (dish) => dish.id !== action.payload,
          )));

        state.total -= 1;
      })
      .addCase(deleteDish.rejected, (state, action) => {
        ((state.isLoading = false), (state.error = action.payload as string));
      });
  },
});

export default dishSlice.reducer;
