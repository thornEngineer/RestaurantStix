import type { Table } from "../../interfaces/Table.interface";

export interface TableState {
  tables: Table[];
  allTables: Table[];
  selectedTable: Table | null;
  page: number;
  limit: number;
  total: number;
  totalPages: number;

  isLoading: boolean;
  error: string | null;
}

export const tableInitialState: TableState = {
  tables: [],
  allTables: [],
  selectedTable: null,
  page: 1,
  limit: 10,
  total: 0,
  totalPages: 0,

  isLoading: false,
  error: null,
};
