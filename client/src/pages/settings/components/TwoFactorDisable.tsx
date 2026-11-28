import { useState } from "react";
import "./TwoFactorDisable.scss";
import { disableTwoFactor } from "../../../store/auth/authThunk";
import { errorToast, successToast } from "../../../utils/toast";
import { useAppDispatch } from "../../../store/store";

interface TwoFactorDisableProps {
  onClose: () => void;
}

const TwoFactorDisable = ({ onClose }: TwoFactorDisableProps) => {
  const dispatch = useAppDispatch();

  const [code, setCode] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCodeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value.replace(/\D/g, "").slice(0, 6);

    setCode(value);
  };

  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (code.length !== 6) {
      errorToast("Enter the 6-digit authentication code");

      return;
    }

    setIsSubmitting(true);

    const result = await dispatch(disableTwoFactor(code));

    setIsSubmitting(false);

    if (disableTwoFactor.fulfilled.match(result)) {
      successToast("Two-factor authentication disabled successfully");

      onClose();

      return;
    }

    if (disableTwoFactor.rejected.match(result)) {
      errorToast(
        typeof result.payload === "string"
          ? result.payload
          : "Failed to disable two-factor authentication",
      );
    }
  };

  return (
    <div className="two_factor_disable_overlay">
      <form className="two_factor_disable_modal" onSubmit={handleSubmit}>
        <button
          className="two_factor_disable_close"
          type="button"
          onClick={onClose}
          disabled={isSubmitting}
        >
          ×
        </button>

        <div className="two_factor_disable_icon">🔐</div>

        <h2>Disable Two-Factor Authentication</h2>

        <p>
          Enter the 6-digit code from your authenticator application to disable
          two-factor authentication.
        </p>

        <label htmlFor="two-factor-disable-code">Authentication code</label>

        <input
          id="two-factor-disable-code"
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={6}
          value={code}
          onChange={handleCodeChange}
          placeholder="000000"
          autoFocus
          disabled={isSubmitting}
        />

        <div className="two_factor_disable_actions">
          <button type="button" onClick={onClose} disabled={isSubmitting}>
            Cancel
          </button>

          <button type="submit" disabled={isSubmitting || code.length !== 6}>
            {isSubmitting ? "Disabling..." : "Disable 2FA"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default TwoFactorDisable;
