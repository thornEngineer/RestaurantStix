import { useState } from "react";
import { useAppDispatch } from "../../../store/store";
import {
  setupTwoFactor,
  verifyTwoFactor,
} from "../../../store/settings/settingsThunk";
import { errorToast, successToast } from "../../../utils/toast";
import "./TwoFactorSetup.scss";

interface TwoFactorSetupProps {
  onClose: () => void;
}

const TwoFactorSetup = ({ onClose }: TwoFactorSetupProps) => {
  const dispatch = useAppDispatch();

  const [qrCode, setQrCode] = useState<string | null>(null);
  const [secret, setSecret] = useState<string | null>(null);
  const [code, setCode] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);

  const handleSetup = async () => {
    setIsLoading(true);

    const result = await dispatch(setupTwoFactor());

    setIsLoading(false);

    if (setupTwoFactor.fulfilled.match(result)) {
      setQrCode(result.payload.qrCode);
      setSecret(result.payload.secret);

      return;
    }

    if (setupTwoFactor.rejected.match(result)) {
      errorToast(
        typeof result.payload === "string"
          ? result.payload
          : "Failed to set up two-factor authentication",
      );
    }
  };

  const handleCodeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value.replace(/\D/g, "").slice(0, 6);

    setCode(value);
  };

  const handleVerify = async () => {
    if (code.length !== 6) {
      errorToast("Enter the 6-digit authentication code");
      return;
    }

    setIsVerifying(true);

    const result = await dispatch(verifyTwoFactor(code));

    setIsVerifying(false);

    if (verifyTwoFactor.fulfilled.match(result)) {
      successToast("Two-factor authentication enabled");

      onClose();

      return;
    }

    if (verifyTwoFactor.rejected.match(result)) {
      errorToast(
        typeof result.payload === "string"
          ? result.payload
          : "Invalid authentication code",
      );
    }
  };

  return (
    <div className="two_factor_setup_overlay">
      <section
        className="two_factor_setup"
        role="dialog"
        aria-modal="true"
        aria-labelledby="two-factor-title"
      >
        <div className="two_factor_setup_header">
          <div>
            <span className="two_factor_setup_badge">Security</span>

            <h2 id="two-factor-title">Two-Factor Authentication</h2>

            <p>
              Add an extra layer of security to your Restaurant CRM account.
            </p>
          </div>

          <button
            className="two_factor_setup_close"
            type="button"
            onClick={onClose}
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <div className="two_factor_setup_body">
          {!qrCode ? (
            <div className="two_factor_setup_start">
              <div className="two_factor_setup_icon">🔐</div>

              <div className="two_factor_setup_start_content">
                <h3>Protect your account</h3>

                <p>
                  Use an authenticator application such as Google Authenticator,
                  Microsoft Authenticator or another TOTP-compatible
                  application.
                </p>

                <div className="two_factor_setup_steps">
                  <div className="two_factor_setup_step">
                    <span>1</span>
                    <p>Generate your personal security key.</p>
                  </div>

                  <div className="two_factor_setup_step">
                    <span>2</span>
                    <p>Scan the QR code with your authenticator app.</p>
                  </div>

                  <div className="two_factor_setup_step">
                    <span>3</span>
                    <p>Enter the 6-digit code to activate 2FA.</p>
                  </div>
                </div>

                <button
                  className="two_factor_setup_primary"
                  type="button"
                  onClick={handleSetup}
                  disabled={isLoading}
                >
                  {isLoading ? "Generating..." : "Generate QR Code"}
                </button>
              </div>
            </div>
          ) : (
            <div className="two_factor_setup_verify">
              <div className="two_factor_setup_qr_section">
                <div className="two_factor_setup_qr">
                  <img src={qrCode} alt="Two-factor authentication QR code" />
                </div>

                <div className="two_factor_setup_qr_information">
                  <h3>Scan the QR code</h3>

                  <p>
                    Open your authenticator application and scan this QR code.
                  </p>

                  <p>
                    After scanning, your application will generate a new 6-digit
                    code every few seconds.
                  </p>
                </div>
              </div>

              {secret && (
                <div className="two_factor_setup_secret">
                  <div>
                    <span>Can't scan the QR code?</span>

                    <p>
                      Enter this setup key manually in your authenticator
                      application.
                    </p>
                  </div>

                  <code>{secret}</code>
                </div>
              )}

              <div className="two_factor_setup_divider">
                <span>Verification</span>
              </div>

              <div className="two_factor_setup_code">
                <label htmlFor="two-factor-code">Authentication code</label>

                <p>
                  Enter the 6-digit code generated by your authenticator app.
                </p>

                <input
                  id="two-factor-code"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  value={code}
                  onChange={handleCodeChange}
                  placeholder="000000"
                  disabled={isVerifying}
                  autoFocus
                />

                <span className="two_factor_setup_code_counter">
                  {code.length}/6
                </span>
              </div>

              <button
                className="two_factor_setup_primary"
                type="button"
                onClick={handleVerify}
                disabled={isVerifying || code.length !== 6}
              >
                {isVerifying ? "Verifying..." : "Verify and Enable"}
              </button>
            </div>
          )}
        </div>

        <div className="two_factor_setup_footer">
          <button
            className="two_factor_setup_cancel"
            type="button"
            onClick={onClose}
            disabled={isLoading || isVerifying}
          >
            Cancel
          </button>
        </div>
      </section>
    </div>
  );
};

export default TwoFactorSetup;
