import { paint } from "./colors.ts";
import type { City, TemperatureUnit } from "./types.ts";

const LINE = "═".repeat(42);

export function unitLabel(unit: TemperatureUnit): string {
  return unit === "fahrenheit" ? "°F" : "°C";
}

export function formatTemperature(value: number, unit: TemperatureUnit): string {
  return `${value.toFixed(1)} ${unitLabel(unit)}`;
}

export function cityLabel(city: City): string {
  return [city.name, city.admin1, city.country].filter(Boolean).join(", ");
}

export function printMenu(cityCount: number, unit: TemperatureUnit): void {
  const line = (text: string): void => console.log(paint(text, "cyan"));
  line(LINE);
  line("         WEATHER CLI");
  line(LINE);
  line("  1. Clima de ciudad default");
  line(`  2. Clima de todas las ciudades (${cityCount})`);
  line("  3. Buscar y agregar ciudad");
  line("  4. Eliminar ciudad");
  line("  5. Establecer ciudad default");
  line(`  8. Ajustes (${unitLabel(unit)})`);
  line("  9. Salir");
  line(LINE);
}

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

export function readInput(message: string): string | null {
  const answer = prompt(message);
  return answer === null ? null : answer.trim();
}
