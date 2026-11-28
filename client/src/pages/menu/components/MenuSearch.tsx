import { FaSearch } from "react-icons/fa";
import "./MenuSearch.scss";
import type { MenuSearchProps } from "../../../interfaces/Menu.interface";

const MenuSearch = ({ search, onSearchChange }: MenuSearchProps) => {
  return (
    <section className="menu_search">
      <FaSearch className="menu_search_icon" />

      <input
        className="menu_search_input"
        type="text"
        placeholder="Search dishes..."
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
      />
    </section>
  );
};

export default MenuSearch;
