import type { TableLocation } from "../store/tables/enums/TableLocation";
import type { TableStatus } from "../store/tables/enums/TableStatus";

export interface Table {
  id: string;

  number: number;
  capacity: number;

  location: TableLocation;

  image: string | null;
  imageFileId: string | null;

  restaurantStatusTable: TableStatus;

  createdAt: string;
  updatedAt: string;
}

export interface TableCardProps {
  table: Table;
  onEdit: (table: Table) => void;

  onDelete: (table: Table) => void;

  onView: (id: string) => void;
}

export interface DeleteTableModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  tableNumber?: number;
}

export interface TableFormProps {
  mode: "create" | "edit";
  onCancel: () => void;
  onSuccess: () => void;
  table?: Table | null;
}

export interface TableImageInputProps {
  onChange: (file: File | null) => void;
  defaultImage?: string | null;
}

export interface TableInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export interface TableModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: "create" | "edit";
  table?: Table | null;
  onSuccess: () => void;
}

export interface TableDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  table: Table | null;
}

export interface TableSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: string[];
  error?: string;
}

export interface TablePaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export type TableFilter = "All" | TableStatus;

export interface TablesFiltersProps {
  filter: TableFilter;
  onFilterChange: (filter: TableFilter) => void;
}

export interface TablesGridProps {
  tables: Table[];
  onEdit: (table: Table) => void;
  onDelete: (table: Table) => void;
  onView: (id: string) => void;
}

export interface TablesHeaderProps {
  onAddTable: () => void;
}

export interface TablesSearchProps {
  search: string;
  onSearchChange: (value: string) => void;
}

export interface TableStatusProps {
  status: "AVAILABLE" | "OCCUPIED" | "RESERVED";
}

export interface GetTablesResponse {
  restaurantTables: Table[];

  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface GetTablesParams {
  page: number;
  limit: number;
  search?: string;
  status?: TableStatus;
}
