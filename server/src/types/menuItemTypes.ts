import { MenuItemStatus } from "../generated/prisma";

export interface CreateMenuItemDto {
  name: string;
  description?: string;
  price: number;
  categoryId: string;
  status: MenuItemStatus;
}

export interface UpdateMenuItemDto {
  name?: string;
  description?: string;
  price?: number;
  categoryId?: string;
  status?: MenuItemStatus;
}
