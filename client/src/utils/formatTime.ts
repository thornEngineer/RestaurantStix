import type { TimeFormat } from "../store/settings/settingsInitialState";

export const formatTime = (
  value: string | Date,
  format: TimeFormat,
): string => {
  const date = new Date(value);

  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: format === "12 Hours",
  });
};
