import type { AppData, TemperatureUnit } from "../types/AppData.ts";

export function updateUnit(data: AppData, unit: TemperatureUnit): void {
  data.settings.unit = unit;
}

export function toggleUnitSetting(data: AppData): TemperatureUnit {
  const next = data.settings.unit === "celsius" ? "fahrenheit" : "celsius";
  updateUnit(data, next);
  return next;
}
