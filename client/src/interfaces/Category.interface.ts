import type { InputHTMLAttributes } from "react";

export interface Category {
  id: string;
  name: string;
  description: string | null;
  image: string | null;
  createdAt: string;
  updatedAt: string;
  _count: {
    menuItems: number;
  };
}

export interface CategoryCardProps {
  category: Category;

  onEdit: (category: Category) => void;

  onDelete: (category: Category) => void;

  onView: (id: string) => void;
}

export interface CategoryImageInputProps {
  onChange: (file: File) => void;
  defaultImage?: string;
}

export interface CategoryFormProps {
  mode: "create" | "edit";
  onCancel: () => void;
  category?: Category | null;
  onSuccess: () => void;
}

export interface CategoryInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export interface CategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: "create" | "edit";
  category?: Category | null;
  onSuccess: () => void;
}

export interface CategoryDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  category: Category | null;
}

export interface DeleteCategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDelete: () => void;
  category?: Category | null;
}

export interface CategoriesGridProps {
  categories: Category[];
  onEdit: (category: Category) => void;
  onDelete: (category: Category) => void;
  onView: (id: string) => void;
}

export interface CategoriesHeaderProps {
  onCreate: () => void;
}

export interface CategoriesSearchProps {
  search: string;
  onSearchChange: (value: string) => void;
}

export interface GetCategoriesParams {
  page: number;
  limit: number;
  search?: string;
}

export interface GetCategoriesResponse {
  categories: Category[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface CategoryPaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}
