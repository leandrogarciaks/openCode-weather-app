export type TemperatureUnit = "celsius" | "fahrenheit";

export interface City {
  id: number;
  name: string;
  country: string;
  admin1?: string;
  latitude: number;
  longitude: number;
}

export interface Settings {
  unit: TemperatureUnit;
}

export interface AppData {
  cities: City[];
  defaultCityId: number | null;
  settings: Settings;
}
