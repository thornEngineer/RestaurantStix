import type { InputHTMLAttributes } from "react";
import type { DishStatus } from "../store/menu/enums/DishStatus";
import type { SelectOption } from "./SelectOption.interface";
import type { Category } from "./Category.interface";

export interface Dish {
  id: string;
  name: string;
  description: string | null;
  image: string | null;
  imageFileId: string | null;
  price: number;
  status: DishStatus;
  categoryId: string;

  category: {
    id: string;
    name: string;
  };

  createdAt: string;
  updatedAt: string;
}

export interface MenuCardProps {
  dish: Dish;

  onEdit: (dish: Dish) => void;

  onDelete: (dish: Dish) => void;

  onView: (id: string) => void;
}

export interface DeleteDishModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDelete: () => void;
  dish?: Dish | null;
}

export interface MenuFormProps {
  mode: "create" | "edit";
  onCancel: () => void;
  onSuccess: () => void;
  dish?: Dish | null;
}

export interface MenuImageInputProps {
  onChange: (file: File | null) => void;
  defaultImage?: string | null;
}

export interface MenuInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export interface MenuModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  mode: "create" | "edit";
  dish?: Dish | null;
}

export interface DishDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  dish: Dish | null;
}

export interface MenuSelectProps {
  label: string;
  options: string[] | SelectOption[];
  error?: string;
}

export type MenuFilter = "All" | string;

export interface MenuFiltersProps {
  categories: Category[];
  filter: MenuFilter;
  onFilterChange: (filter: MenuFilter) => void;
}

export interface MenuGridProps {
  dishes: Dish[];
  onEdit: (dish: Dish) => void;
  onDelete: (dish: Dish) => void;
  onView: (id: string) => void;
}

export interface MenuHeaderProps {
  onCreate: () => void;
}

export interface MenuPaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export interface MenuSearchProps {
  search: string;
  onSearchChange: (value: string) => void;
}

export interface MenuStatusProps {
  status: "AVAILABLE" | "UNAVAILABLE";
}

export interface GetDishesResponse {
  menuItems: Dish[];

  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface GetDishesParams {
  page: number;
  limit: number;
  search?: string;
  categoryId?: string;
}
