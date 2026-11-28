import { Navigate, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import LoginPage from "./pages/login/LoginPage";
import RegisterPage from "./pages/register/RegisterPage";
import Dashboard from "./components/layout/dashboard/Dashboard";
import DashboardPage from "./pages/dashboard/DashboardPage";
import EmployeesPage from "./pages/employees/EmployeesPage";
import TablesPage from "./pages/tables/TablesPage";
import ReservationsPage from "./pages/reservations/ReservationsPage";
import OrdersPage from "./pages/orders/OrdersPage";
import MenuPage from "./pages/menu/MenuPage";
import CategoriesPage from "./pages/categories/CategoriesPage";
import NotFoundPage from "./pages/not-found/NotFoundPage";
import ProfilePage from "./pages/profile/ProfilePage";
import SettingsPage from "./pages/settings/SettingsPage";
import ChangePasswordPage from "./pages/changePassword/ChangePasswordPage";
import ForgotPasswordPage from "./pages/forgotPassword/ForgotPasswordPage";
import ResetPasswordPage from "./pages/resetPassword/ResetPasswordPage";
import PublicRoute from "./guards/PublicRoute";
import PrivateRoute from "./guards/PrivateRoute";

import { useAppDispatch, useAppSelector } from "./store/store";
import { useEffect } from "react";

import { getEmployees } from "./store/employees/employeeThunk";
import { getReservations } from "./store/reservations/reservationThunk";
import { getTables } from "./store/tables/tableThunk";
import { getCategories } from "./store/categories/categoryThunk";
import { getDishes } from "./store/menu/dishThunk";
import { getOrders } from "./store/orders/orderThunk";

import LanguageSync from "./components/LanguageSync";
import { getNotifications } from "./store/notifications/notificationThunk";
import { disconnectSocket, initSocket } from "./utils/socket";
import { addNotification } from "./store/notifications/notificationSlice";
import type { Notification } from "./interfaces/Notification.interface";
import { getSettings } from "./store/settings/settingsThunk";
import CustomerRegisterPage from "./customers/pages/CustomerRegisterPage";
import CustomerLoginPage from "./customers/pages/CustomerLoginPage";
import CustomerPage from "./customers/CustomerPage";

export default function App() {
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);
  const autoRefresh = useAppSelector(
    (state) => state.settings.preferences.autoRefresh,
  );

  const theme = useAppSelector((state) => state.settings.theme);

  const dispatch = useAppDispatch();

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    if (!isAuthenticated) return;
    dispatch(getSettings());

    dispatch(getEmployees({ page: 1, limit: 10 }));
    dispatch(getReservations({ page: 1, limit: 10 }));
    dispatch(getTables({ page: 1, limit: 10 }));
    dispatch(getCategories({ page: 1, limit: 6 }));
    dispatch(getDishes({ page: 1, limit: 6 }));
    dispatch(getOrders({ page: 1, limit: 10 }));
    dispatch(getNotifications());
  }, [dispatch, isAuthenticated]);

  useEffect(() => {
    if (!isAuthenticated || !autoRefresh) return;

    const interval = setInterval(() => {
      dispatch(getEmployees({ page: 1, limit: 10 }));
      dispatch(getReservations({ page: 1, limit: 10 }));
      dispatch(getTables({ page: 1, limit: 10 }));
      dispatch(getCategories({ page: 1, limit: 6 }));
      dispatch(getDishes({ page: 1, limit: 6 }));
      dispatch(getOrders({ page: 1, limit: 10 }));
    }, 60_000);

    return () => {
      clearInterval(interval);
    };
  }, [dispatch, isAuthenticated, autoRefresh]);

  useEffect(() => {
    if (!isAuthenticated || !user?.id) return;

    const socket = initSocket(user.id);

    const handleNotification = (notification: Notification) => {
      dispatch(addNotification(notification));
    };

    socket.on("notification", handleNotification);

    return () => {
      socket.off("notification", handleNotification);
      disconnectSocket();
    };
  }, [dispatch, isAuthenticated, user?.id]);

  return (
    <>
      <LanguageSync />

      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/customer/register" element={<CustomerRegisterPage />} />
        <Route path="/customer/login" element={<CustomerLoginPage />} />
        <Route path="/customer" element={<CustomerPage />} />

        <Route element={<PublicRoute />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route
            path="/reset-password/:token"
            element={<ResetPasswordPage />}
          />
        </Route>

        <Route element={<PrivateRoute />}>
          <Route path="/dashboard" element={<Dashboard />}>
            <Route index element={<DashboardPage />} />
            <Route path="employees" element={<EmployeesPage />} />
            <Route path="tables" element={<TablesPage />} />
            <Route path="reservations" element={<ReservationsPage />} />
            <Route path="orders" element={<OrdersPage />} />
            <Route path="menu" element={<MenuPage />} />
            <Route path="categories" element={<CategoriesPage />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="change-password" element={<ChangePasswordPage />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="dark"
      />
    </>
  );
}
