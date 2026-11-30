import { afterEach, expect, mock, test } from "bun:test";
import { printError, printInfo, printWeather } from "./output.ts";
import type { City } from "../types/City.ts";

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
