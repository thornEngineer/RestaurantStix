import type { OrderInputProps } from "../../interfaces/Order.interface";
import "./OrderInput.scss";

const OrderInput = ({ label, error, ...props }: OrderInputProps) => {
  return (
    <div className="order_input_group">
      <label className="order_input_label">{label}</label>

      <input
        className={`order_input ${error ? "order_input_error" : ""}`}
        {...props}
      />

      {error && <span className="order_input_error_text">{error}</span>}
    </div>
  );
};

export default OrderInput;
