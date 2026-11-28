import api from "../../../api/interceptor";
import type { UpdateCurrentUserPayload } from "../payloads/UpdateCurrentUserPayload";

export const updateCurrentUserService = async (
  payload: UpdateCurrentUserPayload,
) => {
  const { data } = await api.put("/users/me", payload);

  return data.user;
};
