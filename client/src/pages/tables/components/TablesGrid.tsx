import { FaSearch } from "react-icons/fa";
import type { TablesGridProps } from "../../../interfaces/Table.interface";
import TableCard from "./TableCard";
import "./TablesGrid.scss";

const TablesGrid = ({ tables, onEdit, onDelete, onView }: TablesGridProps) => {
  return (
    <section className="tables_grid">
      {tables.length > 0 ? (
        tables.map((table) => (
          <TableCard
            key={table.id}
            table={table}
            onEdit={onEdit}
            onDelete={onDelete}
            onView={onView}
          />
        ))
      ) : (
        <div className="tables_grid_empty">
          <FaSearch className="tables_grid_empty_icon" />

          <h3>No tables found</h3>

          <p>Try changing your search or filters</p>
        </div>
      )}
    </section>
  );
};

export default TablesGrid;
