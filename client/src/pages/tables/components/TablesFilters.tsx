import type {
  TableFilter,
  TablesFiltersProps,
} from "../../../interfaces/Table.interface";
import { TableStatus } from "../../../store/tables/enums/TableStatus";
import "./TablesFilters.scss";

const TablesFilters = ({ filter, onFilterChange }: TablesFiltersProps) => {
  const filters: TableFilter[] = [
    "All",
    TableStatus.AVAILABLE,
    TableStatus.OCCUPIED,
    TableStatus.RESERVED,
  ];

  return (
    <section className="tables_filters">
      {filters.map((item) => (
        <button
          key={item}
          type="button"
          className={`tables_filters_button ${filter === item ? "active" : ""}`}
          onClick={() => onFilterChange(item)}
        >
          {item.charAt(0).toUpperCase() + item.slice(1).toLowerCase()}
        </button>
      ))}
    </section>
  );
};

export default TablesFilters;
