import { Link } from "react-router-dom";

const CustomerRegisterFooter = () => {
  return (
    <div className="mt-6 text-center text-sm text-slate-400">
      <span>Already have an account?</span>{" "}
      <Link
        to="/customer/login"
        className="font-semibold text-indigo-400 transition-colors hover:text-indigo-300"
      >
        Sign in
      </Link>
    </div>
  );
};

export default CustomerRegisterFooter;
