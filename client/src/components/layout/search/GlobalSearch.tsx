import { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

import "./GlobalSearch.scss";

import { useAppDispatch, useAppSelector } from "../../../store/store";

import { getAllTables } from "../../../store/tables/tableThunk";
import { getAllDishes } from "../../../store/menu/dishThunk";
import { getOrders } from "../../../store/orders/orderThunk";
import { getReservations } from "../../../store/reservations/reservationThunk";

import type { SearchResult } from "./SearchResult.interface";
import SearchResults from "./SearchResults";

const GlobalSearch = () => {
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  const dispatch = useAppDispatch();

  const employees = useAppSelector((state) => state.employees.employees);

  const orders = useAppSelector((state) => state.orders.orders);

  const reservations = useAppSelector(
    (state) => state.reservations.reservations,
  );

  const tables = useAppSelector((state) => state.tables.allTables);

  const dishes = useAppSelector((state) => state.menu.allDishes);

  const categories = useAppSelector((state) => state.categories.categories);

  useEffect(() => {
    dispatch(getAllTables());

    dispatch(getAllDishes());

    dispatch(
      getOrders({
        page: 1,
        limit: 100,
      }),
    );

    dispatch(
      getReservations({
        page: 1,
        limit: 100,
      }),
    );
  }, [dispatch]);

  const searchValue = search.trim().toLowerCase();

  const employeeResults: SearchResult[] = employees
    .filter((employee) => {
      if (!searchValue) {
        return false;
      }

      const fullName =
        `${employee.firstName} ${employee.lastName ?? ""}`.toLowerCase();

      return (
        fullName.includes(searchValue) ||
        employee.email.toLowerCase().includes(searchValue) ||
        employee.phone?.toLowerCase().includes(searchValue) ||
        employee.role.toLowerCase().includes(searchValue) ||
        employee.status.toLowerCase().includes(searchValue)
      );
    })
    .map((employee) => ({
      id: employee.id,

      title: `${employee.firstName} ${employee.lastName ?? ""}`.trim(),

      description: `${employee.role} • ${employee.email}`,

      link: "/dashboard/employees",

      type: "employee",
    }));

  const orderResults: SearchResult[] = orders
    .filter((order) => {
      if (!searchValue) {
        return false;
      }

      return (
        order.orderNumber.toString().includes(searchValue) ||
        order.customerName.toLowerCase().includes(searchValue) ||
        order.phone.toLowerCase().includes(searchValue) ||
        order.totalPrice.toString().includes(searchValue) ||
        order.orderStatus.toLowerCase().includes(searchValue)
      );
    })
    .map((order) => ({
      id: order.id,

      title: `Order #${order.orderNumber}`,

      description: `${order.customerName} • $${Number(order.totalPrice).toFixed(
        2,
      )}`,

      link: "/dashboard/orders",

      type: "order",
    }));

  const reservationResults: SearchResult[] = reservations
    .filter((reservation) => {
      if (!searchValue) {
        return false;
      }

      const reservationDate = new Date(reservation.reservationDate);

      const date = reservationDate.toLocaleDateString("en-US");

      const time = reservationDate.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      });

      return (
        reservation.customerName.toLowerCase().includes(searchValue) ||
        reservation.phone.toLowerCase().includes(searchValue) ||
        date.toLowerCase().includes(searchValue) ||
        time.toLowerCase().includes(searchValue) ||
        reservation.reservationStatus.toLowerCase().includes(searchValue) ||
        reservation.restaurantTable.number.toString().includes(searchValue)
      );
    })
    .map((reservation) => {
      const reservationDate = new Date(reservation.reservationDate);

      const date = reservationDate.toLocaleDateString("en-US");

      const time = reservationDate.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      });

      return {
        id: reservation.id,

        title: reservation.customerName,

        description: `${date} ${time} • Table #${reservation.restaurantTable.number}`,

        link: "/dashboard/reservations",

        type: "reservation",
      };
    });

  const tableResults: SearchResult[] = tables
    .filter((table) => {
      if (!searchValue) {
        return false;
      }

      return (
        table.number.toString().includes(searchValue) ||
        table.capacity.toString().includes(searchValue) ||
        table.location.toLowerCase().includes(searchValue) ||
        table.restaurantStatusTable.toLowerCase().includes(searchValue)
      );
    })
    .map((table) => ({
      id: table.id,

      title: `Table #${table.number}`,

      description: `${table.capacity} seats • ${table.location} • ${table.restaurantStatusTable}`,

      link: "/dashboard/tables",

      type: "table",
    }));

  const dishResults: SearchResult[] = dishes
    .filter((dish) => {
      if (!searchValue) {
        return false;
      }

      return (
        dish.name.toLowerCase().includes(searchValue) ||
        dish.price.toString().includes(searchValue) ||
        dish.status.toLowerCase().includes(searchValue) ||
        dish.description?.toLowerCase().includes(searchValue)
      );
    })
    .map((dish) => {
      const category = categories.find(
        (category) => category.id === dish.categoryId,
      );

      return {
        id: dish.id,

        title: dish.name,

        description: `${category?.name ?? "No category"} • $${Number(
          dish.price,
        ).toFixed(2)}`,

        link: "/dashboard/menu",

        type: "dish",
      };
    });

  const categoryResults: SearchResult[] = categories
    .filter((category) => {
      if (!searchValue) {
        return false;
      }

      return category.name.toLowerCase().includes(searchValue);
    })
    .map((category) => ({
      id: category.id,

      title: category.name,

      description: category.description ?? "No description",

      link: "/dashboard/categories",

      type: "category",
    }));

  const searchResults: SearchResult[] = [
    ...employeeResults,
    ...orderResults,
    ...reservationResults,
    ...tableResults,
    ...dishResults,
    ...categoryResults,
  ];

  const handleSelect = (result: SearchResult) => {
    navigate(result.link);

    setSearch("");
  };

  return (
    <div className="global_search">
      <div className="global_search_input">
        <FaSearch />

        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      {searchValue && (
        <SearchResults results={searchResults} onSelect={handleSelect} />
      )}
    </div>
  );
};

export default GlobalSearch;
