import type { DateFormat } from "../store/settings/settingsInitialState";

export const formatDate = (
  value: string | Date,
  format: DateFormat,
): string => {
  const date = new Date(value);

  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();

  if (format === "YYYY-MM-DD") {
    return `${year}-${month}-${day}`;
  }

  return `${day}-${month}-${year}`;
};
