import type { AppData } from "../types/AppData.ts";
import type { City } from "../types/City.ts";

export function findCity(data: AppData, id: number | null): City | null {
  if (id === null) return null;
  return data.cities.find((city) => city.id === id) ?? null;
}

export function hasCity(data: AppData, id: number): boolean {
  return data.cities.some((city) => city.id === id);
}

export function storeCity(data: AppData, city: City): void {
  data.cities.push(city);
}

export function deleteCity(data: AppData, id: number): void {
  data.cities = data.cities.filter((city) => city.id !== id);
  if (data.defaultCityId === id) data.defaultCityId = null;
}

export function updateDefaultCity(data: AppData, id: number): void {
  data.defaultCityId = id;
}
