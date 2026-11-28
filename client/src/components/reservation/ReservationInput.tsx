import type { ReservationInputProps } from "../../interfaces/Reservation.interface";
import "./ReservationInput.scss";

const ReservationInput = ({
  label,
  error,
  ...props
}: ReservationInputProps) => {
  return (
    <div className="reservation_input_group">
      <label className="reservation_input_label">{label}</label>

      <input
        className={`reservation_input ${error ? "reservation_input_error" : ""}`}
        {...props}
      />

      {error && <span className="reservation_input_error_text">{error}</span>}
    </div>
  );
};

export default ReservationInput;
