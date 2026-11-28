import { useEffect, useState } from "react";

import ReservationHeader from "./components/ReservationHeader";
import ReservationSearch from "./components/ReservationSearch";
import ReservationTable from "./components/ReservationTable";
import ReservationPagination from "./components/ReservationPagination";

import "./ReservationsPage.scss";

import type {
  Reservation,
  ReservationFilter,
} from "../../interfaces/Reservation.interface";

import ReservationModal from "../../components/reservation/ReservationModal";
import DeleteReservationModal from "../../components/reservation/DeleteReservationModal";

import { useAppDispatch, useAppSelector } from "../../store/store";

import {
  deleteReservation,
  getReservationById,
  getReservations,
} from "../../store/reservations/reservationThunk";
import ReservationFilters from "./components/ReservationFilters";
import ReservationDetailsModal from "../../components/reservation/ReservationDetailsModal";

const ReservationsPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  const [mode, setMode] = useState<"create" | "edit">("create");

  const [selectedReservation, setSelectedReservation] =
    useState<Reservation | null>(null);

  const [search, setSearch] = useState("");

  const [filter, setFilter] = useState<ReservationFilter>("All");

  const [page, setPage] = useState(1);

  const dispatch = useAppDispatch();

  const limit = 10;

  const {
    reservations,
    totalPages,
    selectedReservation: selectedReservationFromStore,
  } = useAppSelector((state) => state.reservations);

  useEffect(() => {
    dispatch(
      getReservations({
        page,
        limit,
        search: search.trim() || undefined,
        status: filter === "All" ? undefined : filter,
      }),
    );
  }, [dispatch, page, search, filter]);

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const handleFilterChange = (value: ReservationFilter) => {
    setFilter(value);
    setPage(1);
  };

  const handleCreateReservation = () => {
    setMode("create");

    setSelectedReservation(null);

    setIsModalOpen(true);
  };

  const handleEditReservation = (reservation: Reservation) => {
    setMode("edit");

    setSelectedReservation(reservation);

    setIsModalOpen(true);
  };

  const handleDeleteReservation = (reservation: Reservation) => {
    setSelectedReservation(reservation);

    setIsDeleteOpen(true);
  };

  const handleConfirmDelete = async (reservation: Reservation) => {
    const result = await dispatch(deleteReservation(reservation.id));

    if (deleteReservation.fulfilled.match(result)) {
      setIsDeleteOpen(false);

      setSelectedReservation(null);

      if (reservations.length === 1 && page > 1) {
        setPage((prev) => prev - 1);
      }
    }
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleViewReservation = async (id: string) => {
    const result = await dispatch(getReservationById(id));

    if (getReservationById.fulfilled.match(result)) {
      setIsDetailsOpen(true);
    }
  };
  return (
    <section className="reservations_page">
      <ReservationHeader onCreate={handleCreateReservation} />

      <ReservationSearch search={search} onSearchChange={handleSearchChange} />

      <ReservationFilters filter={filter} onFilterChange={handleFilterChange} />

      <ReservationTable
        reservations={reservations}
        onEdit={handleEditReservation}
        onDelete={handleDeleteReservation}
        onView={handleViewReservation}
      />

      <ReservationPagination
        page={page}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />

      <ReservationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        mode={mode}
        reservation={selectedReservation}
      />

      <ReservationDetailsModal
        isOpen={isDetailsOpen}
        onClose={() => setIsDetailsOpen(false)}
        reservation={selectedReservationFromStore}
      />

      <DeleteReservationModal
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleConfirmDelete}
        guestName={selectedReservation?.customerName}
        reservation={selectedReservation}
      />
    </section>
  );
};

export default ReservationsPage;
