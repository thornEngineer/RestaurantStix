import { FaSearch } from "react-icons/fa";
import "./TablesSearch.scss";
import type { TablesSearchProps } from "../../../interfaces/Table.interface";

const TablesSearch = ({ search, onSearchChange }: TablesSearchProps) => {
  return (
    <section className="tables_search">
      <FaSearch className="tables_search_icon" />

      <input
        className="tables_search_input"
        type="text"
        placeholder="Search tables..."
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
      />
    </section>
  );
};

export default TablesSearch;
