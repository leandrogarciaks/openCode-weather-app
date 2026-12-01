import { searchCities } from "../api/geocoding.ts";
import { pickCity, readInput } from "../presentation/input.ts";
import { printError, printInfo } from "../presentation/output.ts";
import { hasCity, storeCity } from "../storage/citiesStorage.ts";
import { errorMessage } from "../utils/format.ts";
import { listCities } from "./listCities.ts";
import { persist } from "./persist.ts";
import type { AppData } from "../types/AppData.ts";
import type { City } from "../types/City.ts";

export async function addCity(
  data: AppData,
  save: (data: AppData) => Promise<void> = persist,
): Promise<void> {
  const name = readInput("  Nombre de la ciudad: ");
  if (name === null) return;
  if (name.length === 0) {
    printError("Debes ingresar un nombre.");
    return;
  }

  let results: City[];
  try {
    results = await searchCities(name);
  } catch (error) {
    printError(errorMessage(error, "No se pudo buscar la ciudad."));
    return;
  }

  if (results.length === 0) {
    printInfo("No se encontraron ciudades con ese nombre.");
    return;
  }

  listCities(results);
  const answer = readInput("  Elige una ciudad (0 para cancelar): ");
  if (answer === null || answer === "0") return;

  const selected = pickCity(results, answer);
  if (!selected) {
    printError("Selección inválida.");
    return;
  }

  if (hasCity(data, selected.id)) {
    printInfo("Esa ciudad ya está registrada.");
    return;
  }

  storeCity(data, selected);
  await save(data);
  printInfo("Ciudad agregada correctamente.");
}
