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
  console.log(LINE);
  console.log("         WEATHER CLI");
  console.log(LINE);
  console.log("  1. Clima de ciudad default");
  console.log(`  2. Clima de todas las ciudades (${cityCount})`);
  console.log("  3. Buscar y agregar ciudad");
  console.log("  4. Eliminar ciudad");
  console.log("  5. Establecer ciudad default");
  console.log(`  8. Ajustes (${unitLabel(unit)})`);
  console.log("  9. Salir");
  console.log(LINE);
}

export function printCities(cities: City[]): void {
  cities.forEach((city, index) => {
    console.log(`  ${index + 1}. ${cityLabel(city)}`);
  });
}

export function printWeather(city: City, temperature: number, unit: TemperatureUnit): void {
  console.log(`  ${cityLabel(city)}: ${formatTemperature(temperature, unit)}`);
}

export function printInfo(message: string): void {
  console.log(`  ${message}`);
}

export function printError(message: string): void {
  console.log(`  ✗ ${message}`);
}

export function readInput(message: string): string | null {
  const answer = prompt(message);
  return answer === null ? null : answer.trim();
}
