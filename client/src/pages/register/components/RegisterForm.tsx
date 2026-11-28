import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import RegisterInput from "./RegisterInput";

import type { RegisterFormData } from "../../../interfaces/Register.interface";

import { RegisterSchema } from "../../../schemas/Register.schema";

import "./RegisterForm.scss";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../../../store/store";
import { registerUser } from "../../../store/auth/authThunk";
import { errorToast, successToast } from "../../../utils/toast";

const RegisterForm = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<
    z.input<typeof RegisterSchema>,
    unknown,
    z.output<typeof RegisterSchema>
  >({
    resolver: zodResolver(RegisterSchema),
  });

  const onSubmit = async (data: RegisterFormData) => {
    const result = await dispatch(registerUser(data));
    if (registerUser.fulfilled.match(result)) {
      successToast("Account created successfully!");
      navigate("/dashboard");
    }

    if (registerUser.rejected.match(result)) {
      errorToast(result.payload as string);
    }
  };
  return (
    <form className="register_form" onSubmit={handleSubmit(onSubmit)}>
      <RegisterInput
        id="firstName"
        label="First Name"
        type="text"
        placeholder="Enter your first name"
        autoComplete="given-name"
        error={errors.firstName?.message}
        disabled={isSubmitting}
        {...register("firstName")}
      />

      <RegisterInput
        id="lastName"
        label="Last Name"
        type="text"
        placeholder="Enter your last name"
        autoComplete="family-name"
        error={errors.lastName?.message}
        disabled={isSubmitting}
        {...register("lastName")}
      />

      <RegisterInput
        id="email"
        label="Email"
        type="email"
        placeholder="Enter your email"
        autoComplete="email"
        error={errors.email?.message}
        disabled={isSubmitting}
        {...register("email")}
      />

      <RegisterInput
        id="password"
        label="Password"
        type="password"
        placeholder="Enter your password"
        autoComplete="new-password"
        error={errors.password?.message}
        disabled={isSubmitting}
        {...register("password")}
      />

      <RegisterInput
        id="confirmPassword"
        label="Confirm Password"
        type="password"
        placeholder="Confirm your password"
        autoComplete="new-password"
        error={errors.confirmPassword?.message}
        disabled={isSubmitting}
        {...register("confirmPassword")}
      />

      <button
        className="register_form_button"
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Creating Account..." : "Create Account"}
      </button>
    </form>
  );
};

export default RegisterForm;
