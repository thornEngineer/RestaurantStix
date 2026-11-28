import { useEffect, useState } from "react";
import TablesGrid from "./components/TablesGrid";
import TablesHeader from "./components/TablesHeader";
import TablesSearch from "./components/TablesSearch";
import "./TablesPage.scss";
import type { Table, TableFilter } from "../../interfaces/Table.interface";
import TableModal from "../../components/table/TableModal";
import DeleteTableModal from "../../components/table/DeleteTableModal";
import { useAppDispatch, useAppSelector } from "../../store/store";
import {
  deleteTable,
  getTableById,
  getTables,
} from "../../store/tables/tableThunk";
import TablePagination from "./components/TablePagination";
import TablesFilters from "./components/TablesFilters";
import TableDetailsModal from "../../components/table/TableDetailsModal";

const TablesPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  const [mode, setMode] = useState<"create" | "edit">("create");

  const [selectedTable, setSelectedTable] = useState<Table | null>(null);

  const [search, setSearch] = useState("");

  const [filter, setFilter] = useState<TableFilter>("All");

  const [page, setPage] = useState(1);

  const limit = 10;

  const dispatch = useAppDispatch();

  const tables = useAppSelector((state) => state.tables.tables);

  const totalPages = useAppSelector((state) => state.tables.totalPages);

  const selectedTableFromStore = useAppSelector(
    (state) => state.tables.selectedTable,
  );

  useEffect(() => {
    dispatch(
      getTables({
        page,
        limit,
        search: search.trim() || undefined,
        status: filter === "All" ? undefined : filter,
      }),
    );
  }, [dispatch, page, search, filter]);

  const handleCreateTable = () => {
    setMode("create");

    setSelectedTable(null);

    setIsModalOpen(true);
  };

  const handleEditTable = (table: Table) => {
    setMode("edit");

    setSelectedTable(table);

    setIsModalOpen(true);
  };

  const handleDeleteTable = (table: Table) => {
    setSelectedTable(table);

    setIsDeleteOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!selectedTable) return;

    const result = await dispatch(deleteTable(selectedTable.id));

    if (deleteTable.fulfilled.match(result)) {
      setIsDeleteOpen(false);
      setSelectedTable(null);

      dispatch(
        getTables({
          page,
          limit,
          search: search.trim() || undefined,
          status: filter === "All" ? undefined : filter,
        }),
      );
    }
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const handleFilterChange = (value: TableFilter) => {
    setFilter(value);
    setPage(1);
  };

  const handleSuccess = () => {
    dispatch(
      getTables({
        page,
        limit,
        search: search.trim() || undefined,
        status: filter === "All" ? undefined : filter,
      }),
    );
  };

  const handleViewTable = async (id: string) => {
    const result = await dispatch(getTableById(id));

    if (getTableById.fulfilled.match(result)) {
      setIsDetailsOpen(true);
    }
  };
  return (
    <section className="tables_page">
      <TablesHeader onAddTable={handleCreateTable} />
      <TablesSearch search={search} onSearchChange={handleSearchChange} />

      <TablesFilters filter={filter} onFilterChange={handleFilterChange} />
      <TablesGrid
        tables={tables}
        onEdit={handleEditTable}
        onDelete={handleDeleteTable}
        onView={handleViewTable}
      />

      <TablePagination
        page={page}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
      <TableModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        mode={mode}
        table={selectedTable}
        onSuccess={handleSuccess}
      />
      <TableDetailsModal
        isOpen={isDetailsOpen}
        onClose={() => setIsDetailsOpen(false)}
        table={selectedTableFromStore}
      />
      <DeleteTableModal
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleConfirmDelete}
        tableNumber={selectedTable?.number}
      />
    </section>
  );
};

export default TablesPage;
