import type { UpdateSettingsPayload } from "../payloads/UpdateSettingsPayload";

export const mapSettingsPayloadToApi = (payload: UpdateSettingsPayload) => {
  return {
    ...payload,

    language:
      payload.language === undefined
        ? undefined
        : payload.language === "en"
          ? "EN"
          : "UK",

    theme:
      payload.theme === undefined
        ? undefined
        : payload.theme === "dark"
          ? "DARK"
          : "LIGHT",

    dateFormat:
      payload.dateFormat === undefined
        ? undefined
        : payload.dateFormat === "DD/MM/YYYY"
          ? "DD_MM_YYYY"
          : "YYYY_MM_DD",

    timeFormat:
      payload.timeFormat === undefined
        ? undefined
        : payload.timeFormat === "24 Hours"
          ? "HOURS_24"
          : "HOURS_12",
  };
};
