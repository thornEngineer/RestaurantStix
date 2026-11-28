import imagekit from "../config/imagekit";
import prisma from "../config/prisma";
import { restaurantTableSelect } from "../constants/restaurantTableSelect";
import {
  RestaurantTableLocation,
  RestaurantTableStatus,
} from "../generated/prisma";
import { ErrorHandler } from "../middlewares/errorMiddlewares";
import {
  CreateRestaurantTableDto,
  UpdateRestaurantTableDto,
} from "../types/restaurantStatusTableTypes";

class RestaurantTableService {
  async createRestaurantTable(data: CreateRestaurantTableDto) {
    const table = await prisma.restaurantTable.findUnique({
      where: {
        number: data.number,
      },
    });

    if (table) {
      throw new ErrorHandler("Restaurant table already exists", 409);
    }

    return prisma.restaurantTable.create({
      data: {
        number: data.number,
        capacity: data.capacity,
        location: data.location,
      },
      select: restaurantTableSelect,
    });
  }

  async getAllAvailableRestaurantTables() {
    return prisma.restaurantTable.findMany({
      where: {
        restaurantStatusTable: RestaurantTableStatus.AVAILABLE,
      },
      select: restaurantTableSelect,
      orderBy: [
        {
          location: "asc",
        },
        {
          capacity: "asc",
        },
        {
          number: "asc",
        },
      ],
    });
  }

  async getRestaurantTables(
    page: number,
    limit: number,
    search?: string,
    status?: RestaurantTableStatus,
  ) {
    const skip = (page - 1) * limit;

    const location = search
      ? Object.values(RestaurantTableLocation).find((value) =>
          value.includes(search.toUpperCase().replace(/\s+/g, "_")),
        )
      : undefined;

    const where = {
      ...(status && {
        restaurantStatusTable: status,
      }),

      ...(search && {
        OR: [
          ...(Number.isNaN(Number(search))
            ? []
            : [
                {
                  number: Number(search),
                },
                {
                  capacity: Number(search),
                },
              ]),

          ...(location
            ? [
                {
                  location,
                },
              ]
            : []),
        ],
      }),
    };

    const [restaurantTables, total] = await Promise.all([
      prisma.restaurantTable.findMany({
        skip,
        take: limit,
        where,
        select: restaurantTableSelect,
        orderBy: [
          {
            location: "asc",
          },
          {
            capacity: "asc",
          },
          {
            number: "asc",
          },
        ],
      }),

      prisma.restaurantTable.count({
        where,
      }),
    ]);

    return {
      restaurantTables,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async getRestaurantTableById(tableId: string) {
    const table = await prisma.restaurantTable.findUnique({
      where: {
        id: tableId,
      },
      select: restaurantTableSelect,
    });

    if (!table) {
      throw new ErrorHandler("Restaurant table not found", 404);
    }

    return table;
  }

  async updateRestaurantTable(tableId: string, data: UpdateRestaurantTableDto) {
    const table = await prisma.restaurantTable.findUnique({
      where: {
        id: tableId,
      },
    });

    if (!table) {
      throw new ErrorHandler("Restaurant table not found", 404);
    }

    if (data.number !== undefined) {
      const existingTable = await prisma.restaurantTable.findUnique({
        where: {
          number: data.number,
        },
      });

      if (existingTable && existingTable.id !== tableId) {
        throw new ErrorHandler("Restaurant table already exists", 409);
      }
    }

    const updatedTable = await prisma.restaurantTable.update({
      where: {
        id: tableId,
      },
      data: {
        number: data.number,
        capacity: data.capacity,
        location: data.location,
        restaurantStatusTable: data.restaurantStatusTable,
      },
      select: restaurantTableSelect,
    });

    return updatedTable;
  }

  async uploadRestaurantTableImage(tableId: string, file: any) {
    const restaurantTable = await prisma.restaurantTable.findUnique({
      where: {
        id: tableId,
      },
    });

    if (!restaurantTable) {
      throw new ErrorHandler("Restaurant table not found.", 404);
    }

    if (!file) {
      throw new ErrorHandler("File not uploaded.", 400);
    }

    if (restaurantTable.imageFileId) {
      try {
        await imagekit.deleteFile(restaurantTable.imageFileId);
      } catch (error) {
        console.warn("Old restaurant table image not found. Skipping delete.");
      }
    }

    const result = await imagekit.upload({
      file: file.data,
      fileName: file.name,
      folder: "/restaurant_crm/restaurant-tables",
    });

    const updatedTable = await prisma.restaurantTable.update({
      where: {
        id: tableId,
      },
      data: {
        image: result.url,
        imageFileId: result.fileId,
      },
      select: restaurantTableSelect,
    });

    return updatedTable;
  }

  async deleteRestaurantTable(tableId: string) {
    const table = await prisma.restaurantTable.findUnique({
      where: {
        id: tableId,
      },
    });

    if (!table) {
      throw new ErrorHandler("Restaurant table not found", 404);
    }

    await prisma.restaurantTable.delete({
      where: {
        id: tableId,
      },
    });

    return {
      message: "Restaurant table deleted successfully",
    };
  }
}

export default new RestaurantTableService();
