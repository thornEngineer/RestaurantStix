import { Link } from "react-router-dom";
import "./RegisterFooter.scss";

const RegisterFooter = () => {
  return (
    <footer className="register_footer">
      <span className="register_footer_text">Already have an account?</span>

      <Link to={"/login"} className="register_footer_link">
        Sign In
      </Link>
    </footer>
  );
};

export default RegisterFooter;
