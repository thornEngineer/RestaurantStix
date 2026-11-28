import { forwardRef } from "react";
import "./OrderSelect.scss";
import type { OrderSelectProps } from "../../interfaces/Order.interface";

const OrderSelect = forwardRef<
  HTMLSelectElement,
  OrderSelectProps & React.SelectHTMLAttributes<HTMLSelectElement>
>(({ label, options, error, ...props }, ref) => {
  return (
    <div className="order_select_group">
      <label className="order_select_label">{label}</label>

      <div className="order_select_wrapper">
        <select
          ref={ref}
          className={`order_select ${error ? "order_select_error" : ""}`}
          {...props}
        >
          <option value="">Select {label.toLowerCase()}...</option>

          {options.map((option) => {
            if (typeof option === "string") {
              return (
                <option key={option} value={option}>
                  {option}
                </option>
              );
            }

            return (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            );
          })}
        </select>
      </div>

      {error && <span className="order_select_error_text">{error}</span>}
    </div>
  );
});

OrderSelect.displayName = "OrderSelect";

export default OrderSelect;
