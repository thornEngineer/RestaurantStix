import api from "../../../api/interceptor";
import { mapSettingsPayloadToApi } from "../mappers/settingsUpdateMapper";
import type { UpdateSettingsPayload } from "../payloads/UpdateSettingsPayload";
import type { SettingsResponse } from "../types/SettingsResponse";

export const updateSettingsService = async (
  payload: UpdateSettingsPayload,
): Promise<SettingsResponse> => {
  const apiPayload = mapSettingsPayloadToApi(payload);
  const { data } = await api.patch("/settings", apiPayload);

  return data.settings;
};
