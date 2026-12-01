import type { AppData, TemperatureUnit } from "../../src/types/AppData.ts";
import type { City } from "../../src/types/City.ts";

export const ottawa: City = {
  id: 6094817,
  name: "Ottawa",
  country: "Canadá",
  admin1: "Ontario",
  latitude: 45.41117,
  longitude: -75.69812,
};

export const toronto: City = {
  id: 6167865,
  name: "Toronto",
  country: "Canadá",
  admin1: "Ontario",
  latitude: 43.70011,
  longitude: -79.4163,
};

export function makeData(
  options: {
    cities?: City[];
    defaultCityId?: number | null;
    unit?: TemperatureUnit;
  } = {},
): AppData {
  return {
    cities: options.cities ?? [],
    defaultCityId: options.defaultCityId ?? null,
    settings: { unit: options.unit ?? "celsius" },
  };
}
