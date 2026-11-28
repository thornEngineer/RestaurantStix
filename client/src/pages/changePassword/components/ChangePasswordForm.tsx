import { useForm } from "react-hook-form";
import type { ChangePasswordFormData } from "../../../interfaces/ChangePassword.interface";
import "./ChangePasswordForm.scss";
import PasswordInput from "./PasswordInput";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChangePasswordSchema } from "../../../schemas/ChangePassword.schema";
import { useAppDispatch } from "../../../store/store";
import { changePassword } from "../../../store/users/userThunk";
import { errorToast, successToast } from "../../../utils/toast";

const ChangePasswordForm = () => {
  const dispatch = useAppDispatch();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ChangePasswordFormData>({
    resolver: zodResolver(ChangePasswordSchema),
  });

  const onSubmit = async (data: ChangePasswordFormData) => {
    if (data.currentPassword === data.newPassword) {
      errorToast("New password must be different from the current password");
      return;
    }

    const result = await dispatch(
      changePassword({
        currentPassword: data.currentPassword,
        newPassword: data.newPassword,
      }),
    );

    if (changePassword.fulfilled.match(result)) {
      successToast("Password updated successfully!");

      reset();
      return;
    }

    if (changePassword.rejected.match(result)) {
      errorToast(result.payload as string);
    }
  };
  return (
    <form className="change_password_form" onSubmit={handleSubmit(onSubmit)}>
      <PasswordInput
        id="currentPassword"
        label="Current Password"
        placeholder="Enter current password"
        error={errors.currentPassword?.message}
        disabled={isSubmitting}
        autoComplete="current-password"
        {...register("currentPassword")}
      />

      <PasswordInput
        id="newPassword"
        label="New Password"
        placeholder="Enter new password"
        error={errors.newPassword?.message}
        disabled={isSubmitting}
        autoComplete="new-password"
        {...register("newPassword")}
      />

      <PasswordInput
        id="confirmPassword"
        label="Confirm Password"
        placeholder="Confirm new password"
        error={errors.confirmPassword?.message}
        disabled={isSubmitting}
        autoComplete="new-password"
        {...register("confirmPassword")}
      />

      <button
        className="change_password_form_button"
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Updating Password..." : "Update Password"}
      </button>
    </form>
  );
};

export default ChangePasswordForm;
