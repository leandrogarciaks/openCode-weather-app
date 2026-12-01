import { afterEach, beforeEach, expect, mock, test } from "bun:test";
import { removeCity } from "../../src/actions/removeCity.ts";
import { captureLog, restoreConsole } from "../helpers/console.ts";
import { makeData, ottawa, toronto } from "../helpers/fixtures.ts";
import { restorePrompt, stubPrompt } from "../helpers/mocks.ts";

const save = mock(async (_data: unknown) => {});

beforeEach(() => {
  save.mockImplementation(async () => {});
  mock.clearAllMocks();
});

afterEach(() => {
  restoreConsole();
  restorePrompt();
});

test("removeCity avisa si no hay ciudades", async () => {
  const lines = captureLog();
  stubPrompt();
  const data = makeData();

  await removeCity(data, save);

  expect(lines).toEqual(["  No hay ciudades registradas."]);
  expect(save).not.toHaveBeenCalled();
});

test("removeCity permite cancelar con 0", async () => {
  const lines = captureLog();
  stubPrompt("0");
  const data = makeData({ cities: [ottawa] });

  await removeCity(data, save);

  expect(lines).toEqual(["  1. Ottawa, Ontario, Canadá"]);
  expect(data.cities).toEqual([ottawa]);
  expect(save).not.toHaveBeenCalled();
});

test("removeCity rechaza una selección inválida", async () => {
  const lines = captureLog();
  stubPrompt("abc");
  const data = makeData({ cities: [ottawa] });

  await removeCity(data, save);

  expect(lines).toEqual(["  1. Ottawa, Ontario, Canadá", "  ✗ Selección inválida."]);
  expect(data.cities).toEqual([ottawa]);
  expect(save).not.toHaveBeenCalled();
});

test("removeCity elimina la ciudad y guarda el cambio", async () => {
  const lines = captureLog();
  stubPrompt("1");
  const data = makeData({ cities: [ottawa, toronto], defaultCityId: ottawa.id });

  await removeCity(data, save);

  expect(data.cities).toEqual([toronto]);
  expect(data.defaultCityId).toBeNull();
  expect(save).toHaveBeenCalledWith(data);
  expect(lines).toEqual([
    "  1. Ottawa, Ontario, Canadá",
    "  2. Toronto, Ontario, Canadá",
    "  Ciudad eliminada.",
  ]);
});
