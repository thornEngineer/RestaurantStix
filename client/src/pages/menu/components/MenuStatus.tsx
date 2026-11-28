import type { MenuStatusProps } from "../../../interfaces/Menu.interface";
import "./MenuStatus.scss";

const MenuStatus = ({ status }: MenuStatusProps) => {
  return (
    <span className={`menu_card_status ${status}`}>
      {status.charAt(0).toUpperCase() + status.slice(1).toLowerCase()}
    </span>
  );
};

export default MenuStatus;
