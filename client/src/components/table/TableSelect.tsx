import { forwardRef } from "react";
import "./TableSelect.scss";
import type { TableSelectProps } from "../../interfaces/Table.interface";

const TableSelect = forwardRef<HTMLSelectElement, TableSelectProps>(
  ({ label, options, error, ...props }, ref) => {
    return (
      <div className="table_select_group">
        <label className="table_select_label">{label}</label>

        <select
          ref={ref}
          className={`table_select ${error ? "error" : ""}`}
          {...props}
        >
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>

        {error && <span className="table_select_error">{error}</span>}
      </div>
    );
  },
);

TableSelect.displayName = "TableSelect";

export default TableSelect;
