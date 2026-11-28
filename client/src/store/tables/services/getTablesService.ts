import api from "../../../api/interceptor";
import type {
  GetTablesParams,
  GetTablesResponse,
} from "../../../interfaces/Table.interface";

export const getTablesService = async ({
  page,
  limit,
  search,
  status,
}: GetTablesParams): Promise<GetTablesResponse> => {
  const { data } = await api.get("/restaurant-tables", {
    params: {
      page,
      limit,
      search,
      status,
    },
  });

  return data;
};
