import type { Dish } from "../../interfaces/Menu.interface";

export interface DishState {
  dishes: Dish[];
  allDishes: Dish[];
  selectedDish: Dish | null;
  page: number;
  limit: number;
  total: number;
  totalPages: number;

  isLoading: boolean;
  error: string | null;
}

export const dishInitialState: DishState = {
  dishes: [],
  allDishes: [],
  selectedDish: null,
  page: 1,
  limit: 10,
  total: 0,
  totalPages: 0,

  isLoading: false,
  error: null,
};
