import api from "../../../api/interceptor";
import type {
  GetOrdersParams,
  GetOrdersResponse,
} from "../../../interfaces/Order.interface";

export const getOrdersService = async ({
  page,
  limit,
  search,
  status,
}: GetOrdersParams): Promise<GetOrdersResponse> => {
  const { data } = await api.get("/orders", {
    params: {
      page,
      limit,
      search,
      status,
    },
  });

  return {
    orders: data.orders,
    pagination: data.pagination,
  };
};
