import { afterEach, beforeEach, expect, mock, test } from "bun:test";
import { setDefaultCity } from "../../src/actions/setDefaultCity.ts";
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

test("setDefaultCity pide agregar una ciudad primero", async () => {
  const lines = captureLog();
  stubPrompt();
  const data = makeData();

  await setDefaultCity(data, save);

  expect(lines).toEqual(["  Primero agrega una ciudad con la opción 3."]);
  expect(save).not.toHaveBeenCalled();
});

test("setDefaultCity permite cancelar con 0", async () => {
  const lines = captureLog();
  stubPrompt("0");
  const data = makeData({ cities: [ottawa] });

  await setDefaultCity(data, save);

  expect(lines).toEqual(["  1. Ottawa, Ontario, Canadá"]);
  expect(data.defaultCityId).toBeNull();
  expect(save).not.toHaveBeenCalled();
});

test("setDefaultCity rechaza una selección inválida", async () => {
  const lines = captureLog();
  stubPrompt("9");
  const data = makeData({ cities: [ottawa] });

  await setDefaultCity(data, save);

  expect(lines).toEqual(["  1. Ottawa, Ontario, Canadá", "  ✗ Selección inválida."]);
  expect(save).not.toHaveBeenCalled();
});

test("setDefaultCity guarda la ciudad elegida", async () => {
  const lines = captureLog();
  stubPrompt("2");
  const data = makeData({ cities: [ottawa, toronto] });

  await setDefaultCity(data, save);

  expect(data.defaultCityId).toBe(toronto.id);
  expect(save).toHaveBeenCalledWith(data);
  expect(lines).toEqual([
    "  1. Ottawa, Ontario, Canadá",
    "  2. Toronto, Ontario, Canadá",
    "  Ciudad default: Toronto.",
  ]);
});
