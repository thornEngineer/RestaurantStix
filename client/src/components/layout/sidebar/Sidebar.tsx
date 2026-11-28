import type React from "react";
import "./Sidebar.scss";
import {
  FaChartBar,
  FaUsers,
  FaChair,
  FaCalendarAlt,
  FaClipboardList,
  FaUtensils,
  FaTags,
  FaSignOutAlt,
} from "react-icons/fa";
import { NavLink, useNavigate } from "react-router-dom";
import { useAppDispatch } from "../../../store/store";
import { logoutUser } from "../../../store/auth/authThunk";
import { successToast } from "../../../utils/toast";

interface SidebarProps {
  isSidebarOpen: boolean;
  setIsSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const Sidebar = ({ isSidebarOpen, setIsSidebarOpen }: SidebarProps) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  return (
    <aside className={isSidebarOpen ? "sidebar sidebar__open" : "sidebar"}>
      <nav className="sidebar__nav">
        <NavLink
          to={"/dashboard"}
          end
          className={({ isActive }) =>
            isActive ? "sidebar__item active" : "sidebar__item"
          }
          onClick={() => setIsSidebarOpen(false)}
        >
          <FaChartBar />
          <span>Dashboard</span>
        </NavLink>
        <NavLink
          to={"/dashboard/employees"}
          className={({ isActive }) =>
            isActive ? "sidebar__item active" : "sidebar__item"
          }
          onClick={() => setIsSidebarOpen(false)}
        >
          <FaUsers />
          <span>Employees</span>
        </NavLink>
        <NavLink
          to={"/dashboard/tables"}
          className={({ isActive }) =>
            isActive ? "sidebar__item active" : "sidebar__item"
          }
          onClick={() => setIsSidebarOpen(false)}
        >
          <FaChair />
          <span>Tables</span>
        </NavLink>
        <NavLink
          to={"/dashboard/reservations"}
          className={({ isActive }) =>
            isActive ? "sidebar__item active" : "sidebar__item"
          }
          onClick={() => setIsSidebarOpen(false)}
        >
          <FaCalendarAlt />
          <span>Reservations</span>
        </NavLink>
        <NavLink
          to="/dashboard/orders"
          className={({ isActive }) =>
            isActive ? "sidebar__item active" : "sidebar__item"
          }
          onClick={() => setIsSidebarOpen(false)}
        >
          <FaClipboardList />
          <span>Orders</span>
        </NavLink>
        <NavLink
          to={"/dashboard/menu"}
          className={({ isActive }) =>
            isActive ? "sidebar__item active" : "sidebar__item"
          }
          onClick={() => setIsSidebarOpen(false)}
        >
          <FaUtensils />
          <span>Menu</span>
        </NavLink>
        <NavLink
          to={"/dashboard/categories"}
          className={({ isActive }) =>
            isActive ? "sidebar__item active" : "sidebar__item"
          }
          onClick={() => setIsSidebarOpen(false)}
        >
          <FaTags />
          <span>Categories</span>
        </NavLink>
      </nav>

      <button
        onClick={async () => {
          const result = await dispatch(logoutUser());

          if (logoutUser.fulfilled.match(result)) {
            successToast("Logged out successfully.");
            setIsSidebarOpen(false);
            navigate("/");
          }
        }}
        className="sidebar__logout"
      >
        <FaSignOutAlt />
        <span>Logout</span>
      </button>
    </aside>
  );
};

export default Sidebar;
