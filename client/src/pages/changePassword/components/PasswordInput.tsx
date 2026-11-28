import { forwardRef, useState } from "react";
import "./PasswordInput.scss";
import type { PasswordInputProps } from "../../../interfaces/PasswordInput.interface";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ id, label, error, ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);

    const handleShowPassword = () => {
      setShowPassword((current) => !current);
    };
    return (
      <div className="password_input">
        <label className="password_input_label" htmlFor={id}>
          {label}
        </label>

        <div className="password_input_wrapper">
          <input
            id={id}
            ref={ref}
            className={`password_input_field ${error ? "error" : ""}`}
            type={showPassword ? "text" : "password"}
            {...props}
          />

          <button
            className="password_input_toggle"
            type="button"
            onClick={handleShowPassword}
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>

        {error && <span className="password_input_error">{error}</span>}
      </div>
    );
  },
);
PasswordInput.displayName = "PasswordInput";
export default PasswordInput;
