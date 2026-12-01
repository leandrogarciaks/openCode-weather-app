import { pickCity, readInput } from "../presentation/input.ts";
import { printError, printInfo } from "../presentation/output.ts";
import { updateDefaultCity } from "../storage/citiesStorage.ts";
import { listCities } from "./listCities.ts";
import { persist } from "./persist.ts";
import type { AppData } from "../types/AppData.ts";

export async function setDefaultCity(
  data: AppData,
  save: (data: AppData) => Promise<void> = persist,
): Promise<void> {
  if (data.cities.length === 0) {
    printInfo("Primero agrega una ciudad con la opción 3.");
    return;
  }

  listCities(data.cities);
  const answer = readInput("  Elige la ciudad default (0 para cancelar): ");
  if (answer === null || answer === "0") return;

  const selected = pickCity(data.cities, answer);
  if (!selected) {
    printError("Selección inválida.");
    return;
  }

  updateDefaultCity(data, selected.id);
  await save(data);
  printInfo(`Ciudad default: ${selected.name}.`);
}
