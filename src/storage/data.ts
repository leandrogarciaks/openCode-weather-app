import { mkdir } from "node:fs/promises";
import { dirname } from "node:path";
import { DATA_FILE } from "../utils/constants.ts";
import type { AppData, TemperatureUnit } from "../types/AppData.ts";
import type { City } from "../types/City.ts";

export function defaultData(): AppData {
  return { cities: [], defaultCityId: null, settings: { unit: "celsius" } };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isCity(value: unknown): value is City {
  if (!isRecord(value)) return false;
  return (
    typeof value.id === "number" &&
    typeof value.name === "string" &&
    typeof value.country === "string" &&
    typeof value.latitude === "number" &&
    typeof value.longitude === "number" &&
    (value.admin1 === undefined || typeof value.admin1 === "string")
  );
}

function isTemperatureUnit(value: unknown): value is TemperatureUnit {
  return value === "celsius" || value === "fahrenheit";
}

export function isAppData(value: unknown): value is AppData {
  if (!isRecord(value)) return false;
  if (!Array.isArray(value.cities) || !value.cities.every(isCity)) return false;
  if (value.defaultCityId !== null && typeof value.defaultCityId !== "number") return false;
  if (!isRecord(value.settings) || !isTemperatureUnit(value.settings.unit)) return false;
  return true;
}

export async function loadData(filePath: string = DATA_FILE): Promise<AppData> {
  const file = Bun.file(filePath);
  if (!(await file.exists())) return defaultData();

  try {
    const parsed: unknown = JSON.parse(await file.text());
    if (!isAppData(parsed)) return defaultData();

    if (
      parsed.defaultCityId !== null &&
      !parsed.cities.some((city) => city.id === parsed.defaultCityId)
    ) {
      parsed.defaultCityId = null;
    }
    return parsed;
  } catch {
    return defaultData();
  }
}

export async function saveData(data: AppData, filePath: string = DATA_FILE): Promise<void> {
  await mkdir(dirname(filePath), { recursive: true });
  await Bun.write(filePath, JSON.stringify(data, null, 2));
}
