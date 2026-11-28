import { zodResolver } from "@hookform/resolvers/zod";
import "./ForgotPasswordForm.scss";
import { ForgotPasswordSchema } from "../../../schemas/ForgotPassword.schema";
import ForgotPasswordInput from "./ForgotPasswordInput";
import { useForm } from "react-hook-form";
import { useAppDispatch } from "../../../store/store";
import { forgotPasswordUser } from "../../../store/auth/authThunk";
import { errorToast, successToast } from "../../../utils/toast";
import type { ForgotPasswordFormData } from "../../../interfaces/ForgotPassword.interface";

const ForgotPasswordForm = () => {
  const dispatch = useAppDispatch();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(ForgotPasswordSchema),
  });

  const onSubmit = async (data: ForgotPasswordFormData) => {
    const result = await dispatch(forgotPasswordUser(data.email));

    if (forgotPasswordUser.fulfilled.match(result)) {
      successToast("Reset link has been sent to your email.");
    }

    if (forgotPasswordUser.rejected.match(result)) {
      errorToast(result.payload as string);
    }
  };
  return (
    <form className="forgot_password_form" onSubmit={handleSubmit(onSubmit)}>
      <ForgotPasswordInput
        id="email"
        label="Email"
        type="email"
        placeholder="Enter your email"
        autoComplete="email"
        disabled={isSubmitting}
        error={errors.email?.message}
        {...register("email")}
      />

      <button
        className="forgot_password_form_button"
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Sending..." : "Send Reset Link"}
      </button>
    </form>
  );
};

export default ForgotPasswordForm;
