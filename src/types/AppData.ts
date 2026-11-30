import type { City } from "./City.ts";

export type TemperatureUnit = "celsius" | "fahrenheit";

export interface Settings {
  unit: TemperatureUnit;
}

export interface AppData {
  cities: City[];
  defaultCityId: number | null;
  settings: Settings;
}
