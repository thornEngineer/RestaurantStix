import type { PersonalInformationProps } from "../../../interfaces/MyProfile.interface";
import "./PersonalInformation.scss";

const PersonalInformation = ({ user, onEdit }: PersonalInformationProps) => {
  return (
    <section className="personal_information">
      <div className="personal_information_header">
        <h2>Personal Information</h2>

        <button
          className="personal_information_button"
          type="button"
          onClick={onEdit}
        >
          Edit
        </button>
      </div>

      <div className="personal_information_grid">
        <div className="personal_information_item">
          <label>First Name</label>
          <span>{user.firstName}</span>
        </div>

        <div className="personal_information_item">
          <label>Last Name</label>
          <span>{user.lastName}</span>
        </div>

        <div className="personal_information_item">
          <label>Email</label>
          <span>{user.email}</span>
        </div>

        <div className="personal_information_item">
          <label>Phone</label>
          <span>{user.phone || "Not specified"}</span>
        </div>

        <div className="personal_information_item">
          <label>Role</label>
          <span>
            {user.role.charAt(0).toUpperCase() +
              user.role.slice(1).toLowerCase()}
          </span>
        </div>
      </div>
    </section>
  );
};

export default PersonalInformation;
