import { createAsyncThunk } from "@reduxjs/toolkit";
import type { CreateCategoryPayload } from "./payloads/CreateCategoryPayload";
import { createCategoryService } from "./services/createCategoryService";
import { getAllCategoriesService } from "./services/getAllCategoriesService";
import type { UpdateCategoryPayload } from "./payloads/UpdateCategoryPayload";
import { updateCategoryService } from "./services/updateCategoryService";
import { deleteCategoryService } from "./services/deleteCategoryService";
import { uploadCategoryImageService } from "./services/uploadCategoryImageService";
import { getCategoryByIdService } from "./services/getCategoryByIdService";
import type { GetCategoriesParams } from "../../interfaces/Category.interface";
import { getCategoriesService } from "./services/getCategoriesService";

export const createCategory = createAsyncThunk(
  "categories/createCategory",
  async (payload: CreateCategoryPayload, thunkAPI) => {
    try {
      return await createCategoryService(payload);
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Failed to create category");
    }
  },
);

export const getAllCategories = createAsyncThunk(
  "categories/getAllCategories",
  async (_, thunkAPI) => {
    try {
      return await getAllCategoriesService();
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Failed to get categories");
    }
  },
);

export const getCategories = createAsyncThunk(
  "categories/getCategories",
  async (params: GetCategoriesParams, thunkAPI) => {
    try {
      return await getCategoriesService(params);
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Failed to get categories");
    }
  },
);

export const getCategoryById = createAsyncThunk(
  "categories/getCategoryById",
  async (id: string, thunkAPI) => {
    try {
      return await getCategoryByIdService(id);
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Failed to get category");
    }
  },
);

export const updateCategory = createAsyncThunk(
  "categories/updateCategory",
  async (payload: UpdateCategoryPayload, thunkAPI) => {
    try {
      return await updateCategoryService(payload);
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Failed to update category");
    }
  },
);

export const uploadCategoryImage = createAsyncThunk(
  "categories/uploadCategoryImage",
  async ({ id, file }: { id: string; file: File }, thunkAPI) => {
    try {
      return await uploadCategoryImageService(id, file);
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Upload category image failed");
    }
  },
);

export const deleteCategory = createAsyncThunk(
  "categories/deleteCategory",
  async (id: string, thunkAPI) => {
    try {
      return await deleteCategoryService(id);
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Failed to delete category");
    }
  },
);
