import api from "../../../api/interceptor";
import type {
  GetCategoriesParams,
  GetCategoriesResponse,
} from "../../../interfaces/Category.interface";

export const getCategoriesService = async ({
  page,
  limit,
  search,
}: GetCategoriesParams): Promise<GetCategoriesResponse> => {
  const { data } = await api.get("/categories", {
    params: {
      page,
      limit,
      search,
    },
  });

  return data;
};
