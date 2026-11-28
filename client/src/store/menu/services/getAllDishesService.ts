import api from "../../../api/interceptor";
import type { Dish } from "../../../interfaces/Menu.interface";

export const getAllDishesService = async (): Promise<Dish[]> => {
  const { data } = await api.get("/menu-items/all");

  return data.menuItems.map((dish: Dish) => ({
    ...dish,
    price: Number(dish.price),
  }));
};
