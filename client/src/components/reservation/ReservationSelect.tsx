import { forwardRef } from "react";
import "./ReservationSelect.scss";
import type { ReservationSelectProps } from "../../interfaces/Reservation.interface";

const ReservationSelect = forwardRef<HTMLSelectElement, ReservationSelectProps>(
  ({ label, options, error, placeholder, ...props }, ref) => {
    return (
      <div className="reservation_select_group">
        <label className="reservation_select_label">{label}</label>

        <select
          ref={ref}
          className={`reservation_select ${
            error ? "reservation_select_error" : ""
          }`}
          {...props}
        >
          {placeholder && <option value="">{placeholder}</option>}

          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        {error && (
          <span className="reservation_select_error_text">{error}</span>
        )}
      </div>
    );
  },
);

ReservationSelect.displayName = "ReservationSelect";

export default ReservationSelect;
