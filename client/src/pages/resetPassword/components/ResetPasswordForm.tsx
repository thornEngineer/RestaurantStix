import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate, useParams } from "react-router-dom";

import "./ResetPasswordForm.scss";

import ResetPasswordInput from "./ResetPasswordInput";

import { ResetPasswordSchema } from "../../../schemas/ResetPassword.schema";

import { useAppDispatch } from "../../../store/store";
import { resetPasswordUser } from "../../../store/auth/authThunk";
import type { ResetPasswordFormData } from "../../../interfaces/ResetPassword.interface";
import { errorToast, successToast } from "../../../utils/toast";

const ResetPasswordForm = () => {
  const dispatch = useAppDispatch();

  const navigate = useNavigate();

  const { token } = useParams();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(ResetPasswordSchema),
  });

  const onSubmit = async (data: ResetPasswordFormData) => {
    if (!token) return;

    const result = await dispatch(
      resetPasswordUser({
        token,
        password: data.password,
      }),
    );

    if (resetPasswordUser.fulfilled.match(result)) {
      successToast("Password changed successfully.");
      navigate("/login");
    }

    if (resetPasswordUser.rejected.match(result)) {
      errorToast(result.payload as string);
    }
  };

  return (
    <form className="reset_password_form" onSubmit={handleSubmit(onSubmit)}>
      <ResetPasswordInput
        id="password"
        label="New Password"
        type="password"
        placeholder="Enter new password"
        autoComplete="new-password"
        error={errors.password?.message}
        disabled={isSubmitting}
        {...register("password")}
      />

      <ResetPasswordInput
        id="confirmPassword"
        label="Confirm Password"
        type="password"
        placeholder="Confirm new password"
        autoComplete="new-password"
        error={errors.confirmPassword?.message}
        disabled={isSubmitting}
        {...register("confirmPassword")}
      />

      <button
        className="reset_password_form_button"
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Resetting..." : "Reset Password"}
      </button>
    </form>
  );
};

export default ResetPasswordForm;
