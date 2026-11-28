import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./TwoFactorLoginForm.scss";

import { useAppDispatch, useAppSelector } from "../../../store/store";
import { verifyTwoFactorLogin } from "../../../store/auth/authThunk";
import { errorToast, successToast } from "../../../utils/toast";

const TwoFactorLoginForm = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const twoFactorToken = useAppSelector((state) => state.auth.twoFactorToken);

  const defaultDashboard = useAppSelector(
    (state) => state.settings.preferences.defaultDashboard,
  );

  const [code, setCode] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCodeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value.replace(/\D/g, "").slice(0, 6);

    setCode(value);
  };

  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!twoFactorToken) {
      errorToast("Two-factor authentication session expired");
      return;
    }

    if (code.length !== 6) {
      errorToast("Enter the 6-digit authentication code");
      return;
    }

    setIsSubmitting(true);

    const result = await dispatch(
      verifyTwoFactorLogin({
        twoFactorToken,
        code,
      }),
    );

    setIsSubmitting(false);

    if (verifyTwoFactorLogin.fulfilled.match(result)) {
      successToast("Welcome back!");

      navigate(
        defaultDashboard === "Orders" ? "/dashboard/orders" : "/dashboard",
      );

      return;
    }

    if (verifyTwoFactorLogin.rejected.match(result)) {
      errorToast(
        typeof result.payload === "string"
          ? result.payload
          : "Invalid authentication code",
      );
    }
  };

  return (
    <form className="two_factor_login_form" onSubmit={handleSubmit}>
      <div className="two_factor_login_form_header">
        <div className="two_factor_login_form_icon">🔐</div>

        <h2>Two-Factor Authentication</h2>

        <p>Enter the 6-digit code from your authenticator application.</p>
      </div>

      <div className="two_factor_login_form_field">
        <label htmlFor="two-factor-login-code">Authentication code</label>

        <input
          id="two-factor-login-code"
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={6}
          value={code}
          onChange={handleCodeChange}
          placeholder="000000"
          disabled={isSubmitting}
          autoFocus
        />

        <span>{code.length}/6</span>
      </div>

      <button
        className="two_factor_login_form_button"
        type="submit"
        disabled={isSubmitting || code.length !== 6}
      >
        {isSubmitting ? "Verifying..." : "Verify"}
      </button>
    </form>
  );
};

export default TwoFactorLoginForm;
