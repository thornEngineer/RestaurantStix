import {
  RestaurantTableLocation,
  RestaurantTableStatus,
} from "../generated/prisma";

export interface CreateRestaurantTableDto {
  number: number;
  capacity: number;
  location: RestaurantTableLocation;
}

export interface UpdateRestaurantTableDto {
  number?: number;
  capacity?: number;
  location?: RestaurantTableLocation;
  restaurantStatusTable?: RestaurantTableStatus;
}
