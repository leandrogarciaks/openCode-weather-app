import { FORECAST_URL } from "../utils/constants.ts";
import type { TemperatureUnit } from "../types/AppData.ts";
import type { City } from "../types/City.ts";
import type { WeatherResponse } from "../types/Weather.ts";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export async function getCurrentTemperature(
  city: City,
  unit: TemperatureUnit,
): Promise<number> {
  const url = new URL(FORECAST_URL);
  url.searchParams.set("latitude", String(city.latitude));
  url.searchParams.set("longitude", String(city.longitude));
  url.searchParams.set("current", "temperature_2m");
  url.searchParams.set("temperature_unit", unit === "fahrenheit" ? "fahrenheit" : "celsius");

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Error al consultar el clima (HTTP ${response.status}).`);
  }

  const json: unknown = await response.json();
  if (!isRecord(json) || !isRecord(json.current)) {
    throw new Error("La respuesta del clima no tiene el formato esperado.");
  }
  if (typeof json.current.temperature_2m !== "number") {
    throw new Error("La respuesta del clima no incluye la temperatura.");
  }

  const weather: WeatherResponse = {
    current: { temperature_2m: json.current.temperature_2m },
  };
  return weather.current.temperature_2m;
}
