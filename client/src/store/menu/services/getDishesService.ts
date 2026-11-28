import type {
  Dish,
  GetDishesParams,
  GetDishesResponse,
} from "../../../interfaces/Menu.interface";
import api from "../../../api/interceptor";

export const getDishesService = async ({
  page,
  limit,
  search,
  categoryId,
}: GetDishesParams): Promise<GetDishesResponse> => {
  const { data } = await api.get("/menu-items", {
    params: {
      page,
      limit,
      search,
      categoryId,
    },
  });

  return {
    ...data,
    menuItems: data.menuItems.map((dish: Dish) => ({
      ...dish,
      price: Number(dish.price),
    })),
  };
};
