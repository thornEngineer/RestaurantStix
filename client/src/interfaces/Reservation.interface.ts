import type { InputHTMLAttributes, SelectHTMLAttributes } from "react";
import type { ReservationStatus } from "../store/reservations/enum/ReservationStatus";
import type { TableStatus } from "../store/tables/enums/TableStatus";
import type { SelectOption } from "./SelectOption.interface";

export interface Reservation {
  id: string;

  customerName: string;
  phone: string;

  guests: number;

  reservationDate: string;

  reservationStatus: ReservationStatus;

  restaurantTable: {
    id: string;
    number: number;
    capacity: number;
    restaurantStatusTable: TableStatus;
  };

  createdAt: string;
  updatedAt: string;
}

export interface ReservationRowProps {
  reservation: Reservation;

  onEdit: (reservation: Reservation) => void;

  onDelete: (reservation: Reservation) => void;

  onView: (id: string) => void;
}

export interface DeleteReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (reservation: Reservation) => void | Promise<void>;
  guestName?: string;
  reservation: Reservation | null;
}

export interface ReservationActionsProps {
  reservation: Reservation;
  onEdit: (reservation: Reservation) => void;
  onDelete: (reservation: Reservation) => void;
}

export interface ReservationFormProps {
  mode: "create" | "edit";
  onCancel: () => void;
  reservation?: Reservation | null;
}

export interface ReservationInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: "create" | "edit";
  reservation?: Reservation | null;
}

export interface ReservationDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  reservation: Reservation | null;
}

export interface ReservationSelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: SelectOption[];
  error?: string;
  placeholder?: string;
}

export type ReservationFilter = "All" | ReservationStatus;

export interface ReservationFiltersProps {
  filter: ReservationFilter;
  onFilterChange: (filter: ReservationFilter) => void;
}

export interface ReservationHeaderProps {
  onCreate: () => void;
}

export interface ReservationPaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export interface ReservationSearchProps {
  search: string;
  onSearchChange: (value: string) => void;
}

export interface ReservationStatusProps {
  status: "PENDING" | "CONFIRMED" | "COMPLETED" | "CANCELLED";
}

export interface ReservationTableProps {
  reservations: Reservation[];
  onEdit: (reservation: Reservation) => void;
  onDelete: (reservation: Reservation) => void;
  onView: (id: string) => void;
}

export interface GetReservationsResponse {
  reservations: Reservation[];

  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface GetReservationsParams {
  page: number;
  limit: number;
  search?: string;
  status?: string;
}
