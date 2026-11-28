import { Link } from "react-router-dom";
import "./LoginFooter.scss";

const LoginFooter = () => {
  return (
    <footer className="login_footer">
      <span className="login_footer_text">Don't have an account?</span>

      <Link to={"/register"} className="login_footer_link">
        Register
      </Link>
    </footer>
  );
};

export default LoginFooter;
