import { pickCity, readInput } from "../presentation/input.ts";
import { printError, printInfo } from "../presentation/output.ts";
import { deleteCity } from "../storage/citiesStorage.ts";
import { listCities } from "./listCities.ts";
import { persist } from "./persist.ts";
import type { AppData } from "../types/AppData.ts";

export async function removeCity(
  data: AppData,
  save: (data: AppData) => Promise<void> = persist,
): Promise<void> {
  if (data.cities.length === 0) {
    printInfo("No hay ciudades registradas.");
    return;
  }

  listCities(data.cities);
  const answer = readInput("  Elige una ciudad para eliminar (0 para cancelar): ");
  if (answer === null || answer === "0") return;

  const selected = pickCity(data.cities, answer);
  if (!selected) {
    printError("Selección inválida.");
    return;
  }

  deleteCity(data, selected.id);
  await save(data);
  printInfo("Ciudad eliminada.");
}
