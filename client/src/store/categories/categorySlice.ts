import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { categoryInitialState } from "./categoryInitialState";
import {
  createCategory,
  deleteCategory,
  getAllCategories,
  getCategories,
  getCategoryById,
  updateCategory,
  uploadCategoryImage,
} from "./categoryThunk";
import type { Category } from "../../interfaces/Category.interface";

const categorySlice = createSlice({
  name: "categories",
  initialState: categoryInitialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createCategory.pending, (state) => {
        ((state.isLoading = true), (state.error = null));
      })
      .addCase(createCategory.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(createCategory.rejected, (state, action) => {
        ((state.isLoading = false), (state.error = action.payload as string));
      })
      .addCase(getCategories.pending, (state) => {
        ((state.isLoading = true), (state.error = null));
      })
      .addCase(getCategories.fulfilled, (state, action) => {
        state.isLoading = false;
        state.categories = action.payload.categories;
        state.page = action.payload.pagination.page;
        state.limit = action.payload.pagination.limit;
        state.total = action.payload.pagination.total;
        state.totalPages = action.payload.pagination.totalPages;
      })
      .addCase(getCategories.rejected, (state, action) => {
        ((state.isLoading = false), (state.error = action.payload as string));
      })
      .addCase(getAllCategories.pending, (state) => {
        ((state.isLoading = true), (state.error = null));
      })
      .addCase(getAllCategories.fulfilled, (state, action) => {
        ((state.isLoading = false), (state.allCategories = action.payload));
      })
      .addCase(getAllCategories.rejected, (state, action) => {
        ((state.isLoading = false), (state.error = action.payload as string));
      })
      .addCase(getCategoryById.pending, (state) => {
        ((state.isLoading = true), (state.error = null));
      })
      .addCase(getCategoryById.fulfilled, (state, action) => {
        ((state.isLoading = false), (state.selectedCategory = action.payload));
      })
      .addCase(getCategoryById.rejected, (state, action) => {
        ((state.isLoading = false), (state.error = action.payload as string));
      })
      .addCase(updateCategory.pending, (state) => {
        ((state.isLoading = true), (state.error = null));
      })
      .addCase(
        updateCategory.fulfilled,
        (state, action: PayloadAction<Category>) => {
          state.isLoading = false;
          const index = state.categories.findIndex(
            (category) => category.id === action.payload.id,
          );

          if (index !== -1) {
            state.categories[index] = action.payload;
          }
        },
      )
      .addCase(updateCategory.rejected, (state, action) => {
        ((state.isLoading = false), (state.error = action.payload as string));
      })
      .addCase(uploadCategoryImage.pending, (state) => {
        ((state.isLoading = true), (state.error = null));
      })
      .addCase(
        uploadCategoryImage.fulfilled,
        (state, action: PayloadAction<Category>) => {
          state.isLoading = false;

          const index = state.categories.findIndex(
            (category) => category.id === action.payload.id,
          );

          if (index !== -1) {
            state.categories[index] = action.payload;
          }
        },
      )
      .addCase(uploadCategoryImage.rejected, (state, action) => {
        ((state.isLoading = false), (state.error = action.payload as string));
      })
      .addCase(deleteCategory.pending, (state) => {
        ((state.isLoading = true), (state.error = null));
      })
      .addCase(deleteCategory.fulfilled, (state, action) => {
        ((state.isLoading = false),
          (state.categories = state.categories.filter(
            (category) => category.id !== action.payload,
          )));
      })
      .addCase(deleteCategory.rejected, (state, action) => {
        ((state.isLoading = false), (state.error = action.payload as string));
      });
  },
});

export default categorySlice.reducer;
