import { Link } from "react-router-dom";
import ForgotPasswordForm from "./components/ForgotPasswordForm";
import "./ForgotPasswordPage.scss";

const ForgotPasswordPage = () => {
  return (
    <main className="forgot_password_page">
      <div className="forgot_password_card">
        <div className="forgot_password_header">
          <h1>Forgot Password?</h1>

          <p>
            Enter your email address and we'll send you a link to reset your
            password.
          </p>
        </div>

        <ForgotPasswordForm />

        <p className="forgot_password_footer">
          Remembered your password? <Link to="/login">Sign In</Link>
        </p>
      </div>
    </main>
  );
};

export default ForgotPasswordPage;
