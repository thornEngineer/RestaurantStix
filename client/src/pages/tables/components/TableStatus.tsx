import type { TableStatusProps } from "../../../interfaces/Table.interface";
import "./TableStatus.scss";

const TableStatus = ({ status }: TableStatusProps) => {
  return (
    <span className={`table_status ${status}`}>
      {status.charAt(0).toUpperCase() + status.slice(1).toLowerCase()}
    </span>
  );
};

export default TableStatus;
