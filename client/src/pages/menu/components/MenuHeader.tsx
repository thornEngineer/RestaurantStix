import { FaPlus } from "react-icons/fa";
import "./MenuHeader.scss";
import type { MenuHeaderProps } from "../../../interfaces/Menu.interface";

const MenuHeader = ({ onCreate }: MenuHeaderProps) => {
  return (
    <header className="menu_header">
      <div className="menu_header_info">
        <h1 className="menu_header_title">Menu</h1>

        <p className="menu_header_description">Manage restaurant menu</p>
      </div>

      <button className="menu_header_button" onClick={onCreate}>
        <FaPlus />
        Add Dish
      </button>
    </header>
  );
};

export default MenuHeader;
