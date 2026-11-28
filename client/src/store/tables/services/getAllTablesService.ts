import api from "../../../api/interceptor";
import type { Table } from "../../../interfaces/Table.interface";

export const getAllTablesService = async (): Promise<Table[]> => {
  const { data } = await api.get("/restaurant-tables/all");

  return data.restaurantTables;
};
