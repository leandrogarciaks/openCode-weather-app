import { afterEach, expect, test } from "bun:test";
import { printCities, printError, printInfo, printWeather } from "../../src/presentation/output.ts";
import { captureLog, restoreConsole } from "../helpers/console.ts";
import { ottawa, toronto } from "../helpers/fixtures.ts";

afterEach(restoreConsole);

test("printWeather muestra la ciudad y la temperatura", () => {
  const lines = captureLog();
  printWeather(ottawa, 23.46, "celsius");

  expect(lines).toEqual(["  Ottawa, Ontario, Canadá: 23.5 °C"]);
});

test("printWeather usa la unidad seleccionada", () => {
  const lines = captureLog();
  printWeather(ottawa, 75.2, "fahrenheit");

  expect(lines).toEqual(["  Ottawa, Ontario, Canadá: 75.2 °F"]);
});

test("printCities enumera las ciudades desde el uno", () => {
  const lines = captureLog();
  printCities([ottawa, toronto]);

  expect(lines).toEqual([
    "  1. Ottawa, Ontario, Canadá",
    "  2. Toronto, Ontario, Canadá",
  ]);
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
