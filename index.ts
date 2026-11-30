import { getCurrentTemperature, searchCities } from "./src/api.ts";
import { loadData, saveData } from "./src/storage.ts";
import type { AppData, City } from "./src/types.ts";
import {
  printCities,
  printError,
  printInfo,
  printMenu,
  printWeather,
  readInput,
  unitLabel,
} from "./src/ui.ts";

function errorMessage(error: unknown, fallback: string): string {
  return error instanceof Error ? error.message : fallback;
}

async function persist(data: AppData): Promise<void> {
  try {
    await saveData(data);
  } catch {
    printError("No se pudo guardar la configuración.");
  }
}

function pickCity(cities: City[], answer: string): City | null {
  const index = Number(answer) - 1;
  if (!Number.isInteger(index) || index < 0 || index >= cities.length) return null;
  return cities[index] ?? null;
}

async function showWeather(city: City, data: AppData): Promise<void> {
  try {
    const temperature = await getCurrentTemperature(city, data.settings.unit);
    printWeather(city, temperature, data.settings.unit);
  } catch (error) {
    printError(errorMessage(error, "No se pudo obtener el clima."));
  }
}

async function addCity(data: AppData): Promise<void> {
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

  printCities(results);
  const answer = readInput("  Elige una ciudad (0 para cancelar): ");
  if (answer === null || answer === "0") return;

  const selected = pickCity(results, answer);
  if (!selected) {
    printError("Selección inválida.");
    return;
  }

  if (data.cities.some((city) => city.id === selected.id)) {
    printInfo("Esa ciudad ya está registrada.");
    return;
  }

  data.cities.push(selected);
  await persist(data);
  printInfo("Ciudad agregada correctamente.");
}

async function removeCity(data: AppData): Promise<void> {
  if (data.cities.length === 0) {
    printInfo("No hay ciudades registradas.");
    return;
  }

  printCities(data.cities);
  const answer = readInput("  Elige una ciudad para eliminar (0 para cancelar): ");
  if (answer === null || answer === "0") return;

  const selected = pickCity(data.cities, answer);
  if (!selected) {
    printError("Selección inválida.");
    return;
  }

  data.cities = data.cities.filter((city) => city.id !== selected.id);
  if (data.defaultCityId === selected.id) data.defaultCityId = null;
  await persist(data);
  printInfo("Ciudad eliminada.");
}

async function setDefaultCity(data: AppData): Promise<void> {
  if (data.cities.length === 0) {
    printInfo("Primero agrega una ciudad con la opción 3.");
    return;
  }

  printCities(data.cities);
  const answer = readInput("  Elige la ciudad default (0 para cancelar): ");
  if (answer === null || answer === "0") return;

  const selected = pickCity(data.cities, answer);
  if (!selected) {
    printError("Selección inválida.");
    return;
  }

  data.defaultCityId = selected.id;
  await persist(data);
  printInfo(`Ciudad default: ${selected.name}.`);
}

async function toggleUnit(data: AppData): Promise<void> {
  data.settings.unit = data.settings.unit === "celsius" ? "fahrenheit" : "celsius";
  await persist(data);
  printInfo(`Unidad de temperatura: ${unitLabel(data.settings.unit)}.`);
}

async function main(): Promise<void> {
  const data = await loadData();
  printInfo("Bienvenido a Weather CLI.");

  for (;;) {
    printMenu(data.cities.length, data.settings.unit);
    const answer = readInput("  Selecciona una opción: ");
    if (answer === null) break;

    switch (answer) {
      case "1": {
        const city = data.cities.find((item) => item.id === data.defaultCityId);
        if (!city) {
          printInfo("No hay ciudad default. Usa la opción 5 para establecerla.");
          break;
        }
        await showWeather(city, data);
        break;
      }
      case "2": {
        if (data.cities.length === 0) {
          printInfo("No hay ciudades registradas. Usa la opción 3 para agregar una.");
          break;
        }
        for (const city of data.cities) {
          await showWeather(city, data);
        }
        break;
      }
      case "3":
        await addCity(data);
        break;
      case "4":
        await removeCity(data);
        break;
      case "5":
        await setDefaultCity(data);
        break;
      case "8":
        await toggleUnit(data);
        break;
      case "9":
        printInfo("¡Hasta luego!");
        return;
      default:
        printError("Opción inválida.");
    }
  }
}

await main();
