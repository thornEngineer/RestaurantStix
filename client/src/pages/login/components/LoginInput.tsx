import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

import type { LoginInputProps } from "../../../interfaces/Login.interface";

import "./LoginInput.scss";

const LoginInput = ({
  label,
  type,
  className,
  error,
  ...props
}: LoginInputProps) => {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";

  return (
    <div className="login_input">
      <label className="login_input_label" htmlFor={props.id}>
        {label}
      </label>

      <div className="login_input_wrapper">
        <input
          {...props}
          className={`login_input_field ${
            error ? "error" : ""
          } ${className ?? ""}`}
          type={isPassword ? (showPassword ? "text" : "password") : type}
        />

        {isPassword && (
          <button
            type="button"
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="login_input_toggle"
            onClick={() => setShowPassword((prev) => !prev)}
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        )}
      </div>

      {error && <span className="login_input_error">{error}</span>}
    </div>
  );
};

export default LoginInput;
