import { afterEach, expect, test } from "bun:test";
import { captureLog, restoreConsole } from "../helpers/console.ts";
import { listCities } from "../../src/actions/listCities.ts";
import { ottawa, toronto } from "../helpers/fixtures.ts";

afterEach(restoreConsole);

test("listCities muestra las ciudades disponibles", () => {
  const lines = captureLog();
  listCities([ottawa, toronto]);
  expect(lines).toEqual([
    "  1. Ottawa, Ontario, Canadá",
    "  2. Toronto, Ontario, Canadá",
  ]);
});

test("listCities no imprime nada si la lista está vacía", () => {
  const lines = captureLog();
  listCities([]);
  expect(lines).toEqual([]);
});
