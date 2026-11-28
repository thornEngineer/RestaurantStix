import ChangePasswordForm from "./components/ChangePasswordForm";
import "./ChangePasswordPage.scss";

const ChangePasswordPage = () => {
  return (
    <section className="change_password_page">
      <div className="change_password_page_header">
        <h1>Change Password</h1>

        <p>Keep your account secure by updating your password regularly.</p>
      </div>

      <ChangePasswordForm />
    </section>
  );
};

export default ChangePasswordPage;
