import { forwardRef } from "react";
import "./ProfileInput.scss";
import type { ProfileInputProps } from "../../../interfaces/MyProfile.interface";

const ProfileInput = forwardRef<HTMLInputElement, ProfileInputProps>(
  ({ label, error, ...props }, ref) => {
    return (
      <div className="profile_input_group">
        <label className="profile_input_label">{label}</label>

        <input
          ref={ref}
          className={`profile_input ${error ? "error" : ""}`}
          {...props}
        />

        {error && <span className="profile_input_error">{error}</span>}
      </div>
    );
  },
);

export default ProfileInput;
