import type { Category } from "../../interfaces/Category.interface";

export interface CategoryState {
  categories: Category[];
  allCategories: Category[];
  selectedCategory: Category | null;
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  isLoading: boolean;
  error: string | null;
}

export const categoryInitialState: CategoryState = {
  categories: [],
  allCategories: [],
  selectedCategory: null,
  page: 1,
  limit: 6,
  total: 0,
  totalPages: 0,
  isLoading: false,
  error: null,
};
