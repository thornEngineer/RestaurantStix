import { Link } from "react-router-dom";

const CustomerLoginFooter = () => {
  return (
    <div className="mt-6 text-center text-sm text-slate-400">
      <span>Don't have an account?</span>{" "}
      <Link
        to="/customer/register"
        className="font-semibold text-indigo-400 transition-colors hover:text-indigo-300"
      >
        Create account
      </Link>
    </div>
  );
};

export default CustomerLoginFooter;
