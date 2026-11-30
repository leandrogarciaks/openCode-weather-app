import { FORECAST_URL, GEOCODING_URL, SEARCH_COUNT } from "./config.ts";
import type { City, TemperatureUnit } from "./types.ts";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function toCity(value: unknown): City | null {
  if (!isRecord(value)) return null;
  const { id, name, latitude, longitude, country, admin1 } = value;
  if (
    typeof id !== "number" ||
    typeof name !== "string" ||
    typeof latitude !== "number" ||
    typeof longitude !== "number" ||
    typeof country !== "string"
  ) {
    return null;
  }

  const city: City = { id, name, country, latitude, longitude };
  if (typeof admin1 === "string") city.admin1 = admin1;
  return city;
}

export async function searchCities(name: string): Promise<City[]> {
  const url = new URL(GEOCODING_URL);
  url.searchParams.set("name", name);
  url.searchParams.set("count", String(SEARCH_COUNT));
  url.searchParams.set("language", "es");
  url.searchParams.set("format", "json");

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Error al buscar la ciudad (HTTP ${response.status}).`);
  }

  const json: unknown = await response.json();
  if (!isRecord(json) || !Array.isArray(json.results)) return [];
  return json.results.map(toCity).filter((city): city is City => city !== null);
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
  return json.current.temperature_2m;
}
