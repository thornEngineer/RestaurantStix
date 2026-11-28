import api from "../../../api/interceptor";
import type {
  GetReservationsParams,
  GetReservationsResponse,
} from "../../../interfaces/Reservation.interface";

export const getReservationsService = async ({
  page,
  limit,
  search,
  status,
}: GetReservationsParams): Promise<GetReservationsResponse> => {
  const { data } = await api.get("/reservations", {
    params: {
      page,
      limit,
      search,
      status,
    },
  });

  return data;
};
