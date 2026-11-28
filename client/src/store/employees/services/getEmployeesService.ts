import api from "../../../api/interceptor";
import type {
  GetEmployeesParams,
  GetEmployeesResponse,
} from "../../../interfaces/Employee.interface";

export const getEmployeesService = async ({
  page,
  limit,
}: GetEmployeesParams): Promise<GetEmployeesResponse> => {
  const { data } = await api.get("/users", {
    params: {
      page,
      limit,
    },
  });

  return data;
};
