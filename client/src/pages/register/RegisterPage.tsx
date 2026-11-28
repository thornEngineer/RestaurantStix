import RegisterFooter from "./components/RegisterFooter";
import RegisterForm from "./components/RegisterForm";
import RegisterHeader from "./components/RegisterHeader";
import "./RegisterPage.scss";

const RegisterPage = () => {
  return (
    <main className="register_page">
      <div className="register_container">
        <RegisterHeader />

        <RegisterForm />

        <RegisterFooter />
      </div>
    </main>
  );
};

export default RegisterPage;
