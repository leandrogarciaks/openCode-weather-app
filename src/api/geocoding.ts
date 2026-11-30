import { GEOCODING_URL, SEARCH_COUNT } from "../utils/constants.ts";
import type { City } from "../types/City.ts";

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
