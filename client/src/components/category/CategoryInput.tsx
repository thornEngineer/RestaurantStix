import { forwardRef } from "react";
import "./CategoryInput.scss";
import type { CategoryInputProps } from "../../interfaces/Category.interface";

const CategoryInput = forwardRef<HTMLInputElement, CategoryInputProps>(
  ({ label, error, ...props }, ref) => {
    return (
      <div className="category_input_group">
        <label className="category_input_label">{label}</label>

        <input
          ref={ref}
          className={`category_input ${error ? "error" : ""}`}
          {...props}
        />

        {error && <span className="category_input_error">{error}</span>}
      </div>
    );
  },
);

CategoryInput.displayName = "CategoryInput";

export default CategoryInput;
