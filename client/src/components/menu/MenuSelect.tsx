import { forwardRef } from "react";
import "./MenuSelect.scss";
import type { MenuSelectProps } from "../../interfaces/Menu.interface";

const MenuSelect = forwardRef<
  HTMLSelectElement,
  MenuSelectProps & React.SelectHTMLAttributes<HTMLSelectElement>
>(({ label, options, error, ...props }, ref) => {
  return (
    <div className="menu_select_group">
      <label className="menu_select_label">{label}</label>

      <select
        ref={ref}
        className={`menu_select ${error ? "menu_select_error" : ""}`}
        {...props}
      >
        {options.map((option) => {
          const value = typeof option === "string" ? option : option.value;
          const label = typeof option === "string" ? option : option.label;

          return (
            <option key={value} value={value}>
              {label}
            </option>
          );
        })}
      </select>

      {error && <span className="menu_select_error_text">{error}</span>}
    </div>
  );
});

MenuSelect.displayName = "MenuSelect";

export default MenuSelect;
