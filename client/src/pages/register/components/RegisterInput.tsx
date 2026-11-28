import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

import type { RegisterInputProps } from "../../../interfaces/Register.interface";

import "./RegisterInput.scss";

const RegisterInput = ({
  label,
  type,
  className,
  error,
  ...props
}: RegisterInputProps) => {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";
  return (
    <div className="register_input">
      <label className="register_input_label" htmlFor={props.id}>
        {label}
      </label>

      <div className="register_input_wrapper">
        <input
          {...props}
          className={`register_input_field ${
            error ? "error" : ""
          } ${className ?? ""}`}
          type={isPassword ? (showPassword ? "text" : "password") : type}
        />

        {isPassword && (
          <button
            type="button"
            className="register_input_toggle"
            aria-label={showPassword ? "Hide password" : "Show password"}
            onClick={() => setShowPassword((prev) => !prev)}
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        )}
      </div>

      {error && <span className="register_input_error">{error}</span>}
    </div>
  );
};

export default RegisterInput;
