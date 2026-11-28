import {
  FaCalendarAlt,
  FaChair,
  FaClipboardList,
  FaUsers,
} from "react-icons/fa";
import RecentOrders from "./components/RecentOrders";
import StatsCard from "./components/StatsCard";
import UpcomingReservations from "./components/UpcomingReservations";
import "./DashboardPage.scss";
import { useNavigate } from "react-router-dom";
import { useAppSelector } from "../../store/store";

const DashboardPage = () => {
  const navigate = useNavigate();

  const employees = useAppSelector((state) => state.employees.total);

  const orders = useAppSelector((state) => state.orders.total);

  const reservations = useAppSelector((state) => state.reservations.total);

  const tables = useAppSelector((state) => state.tables.total);
  return (
    <section className="dashboard_page">
      <h1 className="dashboard_page_title">Dashboard</h1>
      <div className="dashboard_page_wrapper">
        <div className="dashboard_stats">
          <StatsCard
            title="Employees"
            value={employees}
            icon={<FaUsers />}
            onClick={() => navigate("/dashboard/employees")}
          />

          <StatsCard
            title="Orders"
            value={orders}
            icon={<FaClipboardList />}
            onClick={() => navigate("/dashboard/orders")}
          />

          <StatsCard
            title="Reservations"
            value={reservations}
            icon={<FaCalendarAlt />}
            onClick={() => navigate("/dashboard/reservations")}
          />

          <StatsCard
            title="Tables"
            value={tables}
            icon={<FaChair />}
            onClick={() => navigate("/dashboard/tables")}
          />
        </div>

        <div className="dashboard_sections">
          <RecentOrders />
          <UpcomingReservations />
        </div>
      </div>
    </section>
  );
};

export default DashboardPage;
