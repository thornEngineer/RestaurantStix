import "./ResetPasswordPage.scss";

import ResetPasswordForm from "./components/ResetPasswordForm";

const ResetPasswordPage = () => {
  return (
    <section className="reset_password_page">
      <div className="reset_password_page_container">
        <h1 className="reset_password_page_title">Reset Password</h1>

        <p className="reset_password_page_description">
          Enter your new password below to secure your account.
        </p>

        <ResetPasswordForm />
      </div>
    </section>
  );
};

export default ResetPasswordPage;
