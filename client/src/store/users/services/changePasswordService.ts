import api from "../../../api/interceptor";
import type { ChangePasswordPayload } from "../payloads/ChangePasswordPayload";

export const changePasswordService = async (
  payload: ChangePasswordPayload,
): Promise<void> => {
  await api.put("/users/me/change-password", payload);
};
