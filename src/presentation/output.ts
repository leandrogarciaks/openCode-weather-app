import { paint } from "../utils/colors.ts";
import { cityLabel, formatTemperature } from "../utils/format.ts";
import type { TemperatureUnit } from "../types/AppData.ts";
import type { City } from "../types/City.ts";

export function printCities(cities: City[]): void {
  cities.forEach((city, index) => {
    console.log(`  ${index + 1}. ${cityLabel(city)}`);
  });
}

export function printWeather(city: City, temperature: number, unit: TemperatureUnit): void {
  const value = paint(formatTemperature(temperature, unit), "yellow");
  console.log(`  ${cityLabel(city)}: ${value}`);
}

export function printInfo(message: string): void {
  console.log(paint(`  ${message}`, "green"));
}

export function printError(message: string): void {
  console.log(paint(`  ✗ ${message}`, "red"));
}
