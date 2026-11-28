import "./MenuInput.scss";
import type { MenuInputProps } from "../../interfaces/Menu.interface";

const MenuInput = ({ label, error, ...props }: MenuInputProps) => {
  return (
    <div className="menu_input_group">
      <label className="menu_input_label">{label}</label>

      <input
        className={`menu_input ${error ? "menu_input_error" : ""}`}
        {...props}
      />

      {error && <span className="menu_input_error_text">{error}</span>}
    </div>
  );
};

export default MenuInput;
