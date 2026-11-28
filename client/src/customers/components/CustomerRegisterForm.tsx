import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import CustomerInput from "./CustomerInput";

import {
  CustomerRegisterSchema,
  type CustomerRegisterFormData,
} from "../../schemas/Customer.schema";

import { useAppDispatch, useAppSelector } from "../../store/store";
import { registerCustomer } from "../../store/customers/customerThunk";
import { useNavigate } from "react-router-dom";

const CustomerRegisterForm = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { isLoading, error } = useAppSelector((state) => state.customers);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CustomerRegisterFormData>({
    resolver: zodResolver(CustomerRegisterSchema),
  });

  const onSubmit = async (data: CustomerRegisterFormData) => {
    const { confirmPassword, ...payload } = data;

    const result = await dispatch(registerCustomer(payload));

    if (registerCustomer.fulfilled.match(result)) {
      navigate("/customer");
    }
  };

  const isDisabled = isSubmitting || isLoading;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <CustomerInput
          id="firstName"
          label="First name"
          type="text"
          placeholder="Enter your first name"
          autoComplete="given-name"
          error={errors.firstName?.message}
          disabled={isDisabled}
          {...register("firstName")}
        />

        <CustomerInput
          id="lastName"
          label="Last name"
          type="text"
          placeholder="Enter your last name"
          autoComplete="family-name"
          error={errors.lastName?.message}
          disabled={isDisabled}
          {...register("lastName")}
        />
      </div>

      <CustomerInput
        id="email"
        label="Email"
        type="email"
        placeholder="Enter your email"
        autoComplete="email"
        error={errors.email?.message}
        disabled={isDisabled}
        {...register("email")}
      />

      <CustomerInput
        id="password"
        label="Password"
        type="password"
        placeholder="Enter your password"
        autoComplete="new-password"
        error={errors.password?.message}
        disabled={isDisabled}
        {...register("password")}
      />

      <CustomerInput
        id="confirmPassword"
        label="Confirm password"
        type="password"
        placeholder="Confirm your password"
        autoComplete="new-password"
        error={errors.confirmPassword?.message}
        disabled={isDisabled}
        {...register("confirmPassword")}
      />

      {error && (
        <p className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={isDisabled}
        className="
          mt-2
          w-full
          rounded-xl
          bg-indigo-500
          px-4
          py-3.5
          text-sm
          font-semibold
          text-white
          shadow-lg
          transition-all
          duration-200
          hover:-translate-y-0.5
          hover:bg-indigo-400
          hover:shadow-indigo-500/20
          focus:outline-none
          focus:ring-2
          focus:ring-indigo-400
          focus:ring-offset-2
          focus:ring-offset-slate-900
          active:scale-[0.98]
          disabled:cursor-not-allowed
          disabled:opacity-50
          disabled:transform-none
          disabled:shadow-none
        "
      >
        {isDisabled ? "Creating account..." : "Create account"}
      </button>
    </form>
  );
};

export default CustomerRegisterForm;
