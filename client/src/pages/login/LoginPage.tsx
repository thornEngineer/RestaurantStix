import { useAppSelector } from "../../store/store";
import LoginFooter from "./components/LoginFooter";
import LoginForm from "./components/LoginForm";
import LoginHeader from "./components/LoginHeader";
import TwoFactorLoginForm from "./components/TwoFactorLoginForm";
import "./LoginPage.scss";

const LoginPage = () => {
  const requiresTwoFactor = useAppSelector(
    (state) => state.auth.requiresTwoFactor,
  );
  return (
    <main className="login_page">
      <div className="login_container">
        <LoginHeader />

        {requiresTwoFactor ? <TwoFactorLoginForm /> : <LoginForm />}

        <LoginFooter />
      </div>
    </main>
  );
};

export default LoginPage;
