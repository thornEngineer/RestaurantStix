import api from "../../../api/interceptor";
import type { SettingsResponse } from "../types/SettingsResponse";

export const getSettingsService = async (): Promise<SettingsResponse> => {
  const { data } = await api.get("/settings");

  return data.settings;
};
