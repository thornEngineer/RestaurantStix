import { forwardRef, useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

import "./ResetPasswordInput.scss";
import type { ResetPasswordInputProps } from "../../../interfaces/ResetPassword.interface";

const ResetPasswordInput = forwardRef<
  HTMLInputElement,
  ResetPasswordInputProps
>(({ id, label, type, error, ...props }, ref) => {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";

  return (
    <div className="reset_password_input">
      <label htmlFor={id} className="reset_password_input_label">
        {label}
      </label>

      <div className="reset_password_input_wrapper">
        <input
          ref={ref}
          id={id}
          type={isPassword && showPassword ? "text" : type}
          className={
            error
              ? "reset_password_input_field error"
              : "reset_password_input_field"
          }
          {...props}
        />

        {isPassword && (
          <button
            type="button"
            className="reset_password_input_toggle"
            onClick={() => setShowPassword((prev) => !prev)}
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        )}
      </div>

      {error && <span className="reset_password_input_error">{error}</span>}
    </div>
  );
});

ResetPasswordInput.displayName = "ResetPasswordInput";

export default ResetPasswordInput;
