import { getCurrentTemperature } from "../api/weather.ts";
import { printError, printInfo, printWeather } from "../presentation/output.ts";
import { findCity } from "../storage/citiesStorage.ts";
import { errorMessage } from "../utils/format.ts";
import type { AppData } from "../types/AppData.ts";
import type { City } from "../types/City.ts";

export async function showWeather(city: City, data: AppData): Promise<void> {
  try {
    const temperature = await getCurrentTemperature(city, data.settings.unit);
    printWeather(city, temperature, data.settings.unit);
  } catch (error) {
    printError(errorMessage(error, "No se pudo obtener el clima."));
  }
}

export async function showDefaultWeather(data: AppData): Promise<void> {
  const city = findCity(data, data.defaultCityId);
  if (!city) {
    printInfo("No hay ciudad default. Usa la opción 5 para establecerla.");
    return;
  }
  await showWeather(city, data);
}

export async function showAllWeather(data: AppData): Promise<void> {
  if (data.cities.length === 0) {
    printInfo("No hay ciudades registradas. Usa la opción 3 para agregar una.");
    return;
  }
  for (const city of data.cities) {
    await showWeather(city, data);
  }
}
