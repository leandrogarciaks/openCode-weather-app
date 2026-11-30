import { printCities } from "../presentation/output.ts";
import type { City } from "../types/City.ts";

export function listCities(cities: City[]): void {
  printCities(cities);
}
