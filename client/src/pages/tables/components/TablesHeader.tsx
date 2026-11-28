import { FaPlus } from "react-icons/fa";
import "./TablesHeader.scss";
import type { TablesHeaderProps } from "../../../interfaces/Table.interface";

const TablesHeader = ({ onAddTable }: TablesHeaderProps) => {
  return (
    <header className="tables_header">
      <div className="tables_header_info">
        <h1 className="tables_header_title">Tables</h1>

        <p className="tables_header_description">Manage restaurant tables</p>
      </div>

      <button className="tables_header_button" onClick={onAddTable}>
        <FaPlus />
        Add Table
      </button>
    </header>
  );
};

export default TablesHeader;
