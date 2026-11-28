import { useForm } from "react-hook-form";
import type { LoginFormData } from "../../../interfaces/Login.interface";
import { zodResolver } from "@hookform/resolvers/zod";
import "./LoginForm.scss";
import LoginInput from "./LoginInput";
import { LoginSchema } from "../../../schemas/Login.schema";
import { Link, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../../store/store";
import { loginUser } from "../../../store/auth/authThunk";
import { errorToast, successToast } from "../../../utils/toast";

const LoginForm = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const defaultDashboard = useAppSelector(
    (state) => state.settings.preferences.defaultDashboard,
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(LoginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    const result = await dispatch(loginUser(data));

    if (loginUser.fulfilled.match(result)) {
      if ("user" in result.payload) {
        successToast(`Welcome back, ${result.payload.user.firstName}!`);

        navigate(
          defaultDashboard === "Orders" ? "/dashboard/orders" : "/dashboard",
        );

        return;
      }

      return;
    }

    if (loginUser.rejected.match(result)) {
      errorToast(result.payload as string);
    }
  };

  return (
    <form className="login_form" onSubmit={handleSubmit(onSubmit)}>
      <LoginInput
        id="email"
        label="Email"
        type="email"
        placeholder="Enter your email"
        autoComplete="email"
        error={errors.email?.message}
        disabled={isSubmitting}
        {...register("email")}
      />

      <LoginInput
        id="password"
        label="Password"
        type="password"
        placeholder="Enter your password"
        autoComplete="current-password"
        error={errors.password?.message}
        disabled={isSubmitting}
        {...register("password")}
      />

      <div className="login_form_options">
        <label className="login_form_remember">
          <input type="checkbox" />
          Remember me
        </label>

        <Link to="/forgot-password" className="login_form_forgot">
          Forgot password?
        </Link>
      </div>

      <button
        className="login_form_button"
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Signing In..." : "Sign In"}
      </button>
    </form>
  );
};

export default LoginForm;
