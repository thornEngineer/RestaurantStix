import { Outlet } from "react-router-dom";
import Header from "../header/Header";
import Sidebar from "../sidebar/Sidebar";
import "./Dashboard.scss";
import { useState } from "react";

const Dashboard = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="dashboard">
      <Header setIsSidebarOpen={setIsSidebarOpen} />

      {isSidebarOpen && (
        <div
          className="dashboard__overlay"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <div className="dashboard_layout">
        <Sidebar
          isSidebarOpen={isSidebarOpen}
          setIsSidebarOpen={setIsSidebarOpen}
        />

        <main className="dashboard_content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
