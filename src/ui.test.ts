import { afterEach, expect, mock, test } from "bun:test";
import type { City } from "./types.ts";
import {
  cityLabel,
  formatTemperature,
  printError,
  printInfo,
  printMenu,
  printWeather,
  unitLabel,
} from "./ui.ts";

const originalLog = console.log;
const originalForce = process.env.FORCE_COLOR;
const originalNoColor = process.env.NO_COLOR;

function captureLog(): string[] {
  delete process.env.FORCE_COLOR;
  process.env.NO_COLOR = "1";
  const lines: string[] = [];
  console.log = mock((line: string) => lines.push(line));
  return lines;
}

afterEach(() => {
  console.log = originalLog;
  if (originalForce !== undefined) process.env.FORCE_COLOR = originalForce;
  else delete process.env.FORCE_COLOR;
  if (originalNoColor !== undefined) process.env.NO_COLOR = originalNoColor;
  else delete process.env.NO_COLOR;
});

const ottawa: City = {
  id: 6094817,
  name: "Ottawa",
  country: "Canadá",
  admin1: "Ontario",
  latitude: 45.41117,
  longitude: -75.69812,
};

test("unitLabel devuelve el símbolo correcto", () => {
  expect(unitLabel("celsius")).toBe("°C");
  expect(unitLabel("fahrenheit")).toBe("°F");
});

test("formatTemperature redondea a un decimal", () => {
  expect(formatTemperature(23.46, "celsius")).toBe("23.5 °C");
  expect(formatTemperature(37.9, "fahrenheit")).toBe("37.9 °F");
});

test("cityLabel combina nombre, región y país", () => {
  expect(cityLabel(ottawa)).toBe("Ottawa, Ontario, Canadá");
});

test("cityLabel funciona sin región", () => {
  expect(cityLabel({ ...ottawa, admin1: undefined })).toBe("Ottawa, Canadá");
});

test("printMenu imprime el menú con el número de ciudades y la unidad", () => {
  const lines = captureLog();
  printMenu(2, "celsius");

  expect(lines).toHaveLength(11);
  expect(lines).toContain("         WEATHER CLI");
  expect(lines).toContain("  2. Clima de todas las ciudades (2)");
  expect(lines).toContain("  8. Ajustes (°C)");
});

test("printWeather muestra la ciudad y la temperatura", () => {
  const lines = captureLog();
  printWeather(ottawa, 23.46, "celsius");

  expect(lines).toEqual(["  Ottawa, Ontario, Canadá: 23.5 °C"]);
});

test("printInfo y printError conservan su formato sin colores", () => {
  const lines = captureLog();
  printInfo("Ciudad agregada correctamente.");
  printError("Opción inválida.");

  expect(lines).toEqual(["  Ciudad agregada correctamente.", "  ✗ Opción inválida."]);
});

test("printError usa rojo cuando se fuerza el color", () => {
  const lines = captureLog();
  delete process.env.NO_COLOR;
  process.env.FORCE_COLOR = "1";
  printError("Opción inválida.");

  expect(lines).toEqual(["\x1b[31m  ✗ Opción inválida.\x1b[0m"]);
});
