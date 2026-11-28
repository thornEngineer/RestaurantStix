import { forwardRef } from "react";
import "./ForgotPasswordInput.scss";
import type { ForgotPasswordInputProps } from "../../../interfaces/ForgotPassword.interface";

const ForgotPasswordInput = forwardRef<
  HTMLInputElement,
  ForgotPasswordInputProps
>(({ label, error, ...props }, ref) => {
  return (
    <div className="forgot_password_input">
      <label className="forgot_password_input_label">{label}</label>

      <input
        ref={ref}
        className={`forgot_password_input_field ${error ? "error" : ""}`}
        {...props}
      />

      {error && <span className="forgot_password_input_error">{error}</span>}
    </div>
  );
});

ForgotPasswordInput.displayName = "ForgotPasswordInput";

export default ForgotPasswordInput;
