import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import CustomerInput from "./CustomerInput";

import {
  CustomerLoginSchema,
  type CustomerLoginFormData,
} from "../../schemas/Customer.schema";

import { useAppDispatch, useAppSelector } from "../../store/store";
import { loginCustomer } from "../../store/customers/customerThunk";
import { useNavigate } from "react-router-dom";

const CustomerLoginForm = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { isLoading, error } = useAppSelector((state) => state.customers);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CustomerLoginFormData>({
    resolver: zodResolver(CustomerLoginSchema),
  });

  const onSubmit = async (data: CustomerLoginFormData) => {
    const result = await dispatch(loginCustomer(data));
    if (loginCustomer.fulfilled.match(result)) {
      navigate("/customer");
    }
  };

  const isDisabled = isSubmitting || isLoading;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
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
        autoComplete="current-password"
        error={errors.password?.message}
        disabled={isDisabled}
        {...register("password")}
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
          disabled:transform-none
          disabled:opacity-50
          disabled:shadow-none
        "
      >
        {isDisabled ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
};

export default CustomerLoginForm;
