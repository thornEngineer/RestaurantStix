import { forwardRef } from "react";
import "./TableInput.scss";
import type { TableInputProps } from "../../interfaces/Table.interface";

const TableInput = forwardRef<HTMLInputElement, TableInputProps>(
  ({ label, error, ...props }, ref) => {
    return (
      <div className="table_input_group">
        <label className="table_input_label">{label}</label>

        <input
          ref={ref}
          className={`table_input ${error ? "error" : ""}`}
          {...props}
        />

        {error && <span className="table_input_error">{error}</span>}
      </div>
    );
  },
);

TableInput.displayName = "TableInput";

export default TableInput;
