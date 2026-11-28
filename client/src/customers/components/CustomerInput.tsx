import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

import type { CustomerInputProps } from "../../interfaces/Customer.interface";

const CustomerInput = ({
  label,
  error,
  id,
  type,
  className,
  ...props
}: CustomerInputProps) => {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-semibold text-slate-200">
        {label}
      </label>

      <div className="relative">
        <input
          id={id}
          {...props}
          type={isPassword ? (showPassword ? "text" : "password") : type}
          className={`w-full rounded-xl border bg-slate-800/80 px-4 py-3 text-sm text-white transition
            placeholder:text-slate-500
            focus:outline-none
            ${isPassword ? "pr-12" : ""}
            ${
              error
                ? "border-red-500 focus:border-red-500 focus:ring-4 focus:ring-red-500/10"
                : "border-slate-700 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-400/10"
            }
            ${className ?? ""}
          `}
        />

        {isPassword && (
          <button
            type="button"
            aria-label={showPassword ? "Hide password" : "Show password"}
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-4 top-1/2 flex -translate-y-1/2 items-center justify-center text-slate-400 transition hover:scale-110 hover:text-indigo-400 active:scale-95 focus:outline-none"
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        )}
      </div>

      {error && (
        <span className="text-xs font-medium leading-relaxed text-red-400">
          {error}
        </span>
      )}
    </div>
  );
};

export default CustomerInput;
