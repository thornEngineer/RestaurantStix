import type { AccountInformationProps } from "../../../interfaces/MyProfile.interface";
import "./AccountInformation.scss";

const AccountInformation = ({ user, onEdit }: AccountInformationProps) => {
  return (
    <section className="account_information">
      <div className="account_information_header">
        <h2>Account Information</h2>

        <button
          className="account_information_button"
          type="button"
          onClick={onEdit}
        >
          Edit
        </button>
      </div>

      <div className="account_information_grid">
        <div className="account_information_item">
          <label>Username</label>
          <span>
            {user.firstName && user.lastName
              ? `${user.firstName} ${user.lastName}`
              : "Not specified"}
          </span>
        </div>

        <div className="account_information_item">
          <label>Account ID</label>
          <span>{user.id}</span>
        </div>

        <div className="account_information_item">
          <label>Account Status</label>
          <span>
            {user.status.charAt(0).toUpperCase() +
              user.status.slice(1).toLowerCase()}
          </span>
        </div>

        <div className="account_information_item">
          <label>Email Verified</label>
          <span>Verified</span>
        </div>

        <div className="account_information_item">
          <label>Created At</label>
          <span>
            {user.createdAt
              ? new Date(user.createdAt).toLocaleString("uk-UA")
              : "Not available"}
          </span>
        </div>

        <div className="account_information_item">
          <label>Last Login</label>
          <span>
            {user.lastLogin
              ? new Date(user.lastLogin).toLocaleString("uk-UA")
              : "Not available"}
          </span>
        </div>
      </div>
    </section>
  );
};

export default AccountInformation;
