import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../store/store";
import { logoutCustomer } from "../store/customers/customerThunk";

const CustomerPage = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    const result = await dispatch(logoutCustomer());

    if (logoutCustomer.fulfilled.match(result)) {
      navigate("/customer/login");
    }
  };

  return (
    <main className="flex min-h-screen w-full items-center justify-center">
      <button
        type="button"
        onClick={handleLogout}
        className="
          rounded-xl
          bg-indigo-500
          px-6
          py-3
          font-semibold
          text-white
          transition
          hover:bg-indigo-400
          active:scale-95
          disabled:cursor-not-allowed
        "
      >
        Logout
      </button>
    </main>
  );
};

export default CustomerPage;
